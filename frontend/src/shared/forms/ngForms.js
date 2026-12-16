// Emulation minimale des Reactive Forms d'Angular 13 (FormControl, FormGroup, FormBuilder,
// Validators) pour porter les formulaires sans changer leur logique :
//   - mêmes règles de validation et mêmes objets d'erreur ({ required: true }, { email: true },
//     { minlength: { requiredLength, actualLength } }…) ;
//   - mêmes états (value, valid/invalid, touched, dirty, pristine…) ;
//   - « accesseurs de valeur » appliqués directement au DOM comme dans Angular
//     (champ texte, nombre, case à cocher, bouton radio, liste déroulante) :
//     les champs restent non contrôlés par React, la valeur est écrite par setValue/patchValue/reset.
// Utilisation dans un composant :
//   const form = useFormGroup(() => new FormGroup({ email: new FormControl('', [Validators.required]) }));
//   <input {...form.bind('email', { type: 'email' })} />
import { useLayoutEffect, useReducer, useState } from 'react';

// ---------------------------------------------------------------- Validators
const EMAIL_REGEXP =
  /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

function isEmptyInputValue(value) {
  return value == null || ((typeof value === 'string' || Array.isArray(value)) && value.length === 0);
}
function hasValidLength(value) {
  return value != null && typeof value.length === 'number';
}

export const Validators = {
  required: control => (isEmptyInputValue(control.value) ? { required: true } : null),
  requiredTrue: control => (control.value === true ? null : { required: true }),
  email: control => (isEmptyInputValue(control.value) ? null : EMAIL_REGEXP.test(control.value) ? null : { email: true }),
  minLength: minLength => control =>
    isEmptyInputValue(control.value) || !hasValidLength(control.value)
      ? null
      : control.value.length < minLength
        ? { minlength: { requiredLength: minLength, actualLength: control.value.length } }
        : null,
  maxLength: maxLength => control =>
    hasValidLength(control.value) && control.value.length > maxLength
      ? { maxlength: { requiredLength: maxLength, actualLength: control.value.length } }
      : null,
  pattern: pattern => {
    const regex = typeof pattern === 'string' ? new RegExp(`^${pattern.replace(/^\^/, '').replace(/\$$/, '')}$`) : pattern;
    return control => {
      if (isEmptyInputValue(control.value)) return null;
      const value = control.value;
      return regex.test(value) ? null : { pattern: { requiredPattern: regex.toString(), actualValue: value } };
    };
  },
  min: min => control => {
    if (isEmptyInputValue(control.value) || isEmptyInputValue(min)) return null;
    const value = parseFloat(control.value);
    return !isNaN(value) && value < min ? { min: { min, actual: control.value } } : null;
  },
  max: max => control => {
    if (isEmptyInputValue(control.value) || isEmptyInputValue(max)) return null;
    const value = parseFloat(control.value);
    return !isNaN(value) && value > max ? { max: { max, actual: control.value } } : null;
  },
  nullValidator: () => null,
};

function runValidators(validators, control) {
  let errors = null;
  for (const v of validators) {
    const e = v(control);
    if (e) errors = { ...(errors || {}), ...e };
  }
  return errors;
}
const toArray = v => (v == null ? [] : Array.isArray(v) ? v : [v]);

// ---------------------------------------------------------------- Observable minimal
class SimpleSubject {
  constructor() { this.observers = new Set(); }
  subscribe(observer) {
    const fn = typeof observer === 'function' ? observer : observer?.next?.bind(observer);
    if (fn) this.observers.add(fn);
    return { unsubscribe: () => this.observers.delete(fn) };
  }
  next(v) { this.observers.forEach(fn => fn(v)); }
}

// ---------------------------------------------------------------- AbstractControl
class AbstractControl {
  constructor(validators) {
    this.validators = toArray(validators);
    this.parent = null;
    this.errors = null;
    this.status = 'VALID';
    this.touched = false;
    this.pristine = true;
    this.valueChanges = new SimpleSubject();
    this.statusChanges = new SimpleSubject();
  }
  get valid() { return this.status === 'VALID'; }
  get invalid() { return this.status === 'INVALID'; }
  get pending() { return this.status === 'PENDING'; }
  get disabled() { return this.status === 'DISABLED'; }
  get enabled() { return this.status !== 'DISABLED'; }
  get dirty() { return !this.pristine; }
  get untouched() { return !this.touched; }
  get root() { let x = this; while (x.parent) x = x.parent; return x; }
  _notify() { const r = this.root; if (r._notifier) r._notifier(); }
  /** Recalcule erreurs et statut (de ce contrôle et de ses parents) sans notifier ni émettre. */
  _quietRevalidate() {
    if (this.enabled) { this.errors = runValidators(this.validators, this); this.status = this._calculateStatus(); }
    for (let p = this.parent; p; p = p.parent) { p._setUpValue(); if (p.enabled) { p.errors = runValidators(p.validators, p); p.status = p._calculateStatus(); } }
  }

  setValidators(v) { this.validators = toArray(v); }
  addValidators(v) { for (const f of toArray(v)) if (!this.validators.includes(f)) this.validators.push(f); }
  removeValidators(v) { const rm = toArray(v); this.validators = this.validators.filter(f => !rm.includes(f)); }
  hasValidator(v) { return this.validators.includes(v); }
  clearValidators() { this.validators = []; }
  setErrors(errors) { this.errors = errors; this.status = this._calculateStatus(); this._notify(); }
  getError(code, path) { const c = path ? this.get(path) : this; return c && c.errors ? c.errors[code] : null; }
  hasError(code, path) { return !!this.getError(code, path); }

  markAsTouched({ onlySelf = false } = {}) { this.touched = true; if (this.parent && !onlySelf) this.parent.markAsTouched({ onlySelf }); this._notify(); }
  markAsUntouched() { this.touched = false; this._forEachChild(c => c.markAsUntouched()); if (this.parent) this.parent._updateTouched(); this._notify(); }
  markAsDirty({ onlySelf = false } = {}) { this.pristine = false; if (this.parent && !onlySelf) this.parent.markAsDirty({ onlySelf }); this._notify(); }
  markAsPristine() { this.pristine = true; this._forEachChild(c => c.markAsPristine()); if (this.parent) this.parent._updatePristine(); this._notify(); }
  markAllAsTouched() { this.markAsTouched({ onlySelf: true }); this._forEachChild(c => c.markAllAsTouched()); }
  _updateTouched() { this.touched = this._anyChild(c => c.touched); if (this.parent) this.parent._updateTouched(); }
  _updatePristine() { this.pristine = !this._anyChild(c => c.dirty); if (this.parent) this.parent._updatePristine(); }

  disable({ emitEvent = true } = {}) {
    this.status = 'DISABLED'; this.errors = null;
    this._forEachChild(c => c.disable({ emitEvent }));
    this._onDisabledChange();
    if (this.parent) this.parent.updateValueAndValidity({ emitEvent });
    this._notify();
  }
  enable({ emitEvent = true } = {}) {
    this.status = 'VALID';
    this._forEachChild(c => c.enable({ emitEvent }));
    this.updateValueAndValidity({ onlySelf: true, emitEvent });
    this._onDisabledChange();
    if (this.parent) this.parent.updateValueAndValidity({ emitEvent });
    this._notify();
  }
  _onDisabledChange() {}

  updateValueAndValidity({ onlySelf = false, emitEvent = true } = {}) {
    this._setUpValue();
    if (this.enabled) {
      this.errors = runValidators(this.validators, this);
      this.status = this._calculateStatus();
    }
    if (emitEvent) { this.valueChanges.next(this.value); this.statusChanges.next(this.status); }
    if (this.parent && !onlySelf) this.parent.updateValueAndValidity({ onlySelf, emitEvent });
    this._notify();
  }
  _setUpValue() {}
  _calculateStatus() {
    if (this._allChildrenDisabled()) return 'DISABLED';
    if (this.errors) return 'INVALID';
    if (this._anyChild(c => c.status === 'INVALID')) return 'INVALID';
    return 'VALID';
  }
  _allChildrenDisabled() { return this.disabled; }
  _anyChild() { return false; }
  _forEachChild() {}
}

// ---------------------------------------------------------------- FormControl
export class FormControl extends AbstractControl {
  constructor(formState = null, validators = null) {
    super(validators);
    const isBoxed = formState && typeof formState === 'object' && 'value' in formState && 'disabled' in formState;
    this.value = isBoxed ? formState.value : formState;
    this._elements = new Map(); // élément DOM -> options de l'accesseur
    this._refs = new Map();
    if (isBoxed && formState.disabled) this.status = 'DISABLED';
    else this.updateValueAndValidity({ onlySelf: true, emitEvent: false });
  }
  setValue(value, { onlySelf = false, emitEvent = true, emitModelToViewChange = true } = {}) {
    this.value = value;
    if (emitModelToViewChange) this._writeToElements();
    this.updateValueAndValidity({ onlySelf, emitEvent });
  }
  patchValue(value, options = {}) { this.setValue(value, options); }
  reset(formState = null, options = {}) {
    const isBoxed = formState && typeof formState === 'object' && 'value' in formState && 'disabled' in formState;
    this.markAsPristine(); this.markAsUntouched();
    this.setValue(isBoxed ? formState.value : formState, options);
  }
  _allChildrenDisabled() { return this.disabled; }
  _onDisabledChange() { for (const el of this._elements.keys()) el.disabled = this.disabled; }

  /** Directives de validation d'Angular (RequiredValidator, MaxLengthValidator, MaxValidator…). */
  _applyAttrValidators(opts) {
    this._attrValidators = this._attrValidators || {};
    const add = (key, fn) => { if (!this._attrValidators[key]) { this._attrValidators[key] = fn; this.validators.push(fn); this._quietRevalidate(); } };
    if (opts.required) add('required', Validators.required);
    if (opts.maxLength !== undefined) add('maxlength', Validators.maxLength(opts.maxLength));
    if (opts.minLength !== undefined) add('minlength', Validators.minLength(opts.minLength));
    if (opts.max !== undefined) add('max', Validators.max(opts.max));
    if (opts.min !== undefined) add('min', Validators.min(opts.min));
    if (opts.pattern !== undefined) add('pattern', Validators.pattern(opts.pattern));
  }

  // ----- accesseurs de valeur (comme DefaultValueAccessor, NumberValueAccessor, etc.)
  _writeToElements() { for (const [el, opts] of this._elements) writeValue(el, opts, this.value); }
  _ref(key, opts) {
    if (!this._refs.has(key)) {
      let current = null; let cleanup = null;
      this._refs.set(key, el => {
        if (current && current !== el) { cleanup?.(); this._elements.delete(current); current = null; }
        if (el && el !== current) {
          current = el;
          this._elements.set(el, opts);
          writeValue(el, opts, this.value);
          el.disabled = this.disabled || el.disabled;
          cleanup = listen(el, opts, this);
        }
      });
    }
    return this._refs.get(key);
  }
}

function accessorKind(el, opts) {
  const type = (opts.type || el.getAttribute('type') || '').toLowerCase();
  if (el.tagName === 'SELECT') return 'select';
  if (type === 'checkbox') return 'checkbox';
  if (type === 'radio') return 'radio';
  if (type === 'number' || type === 'range') return 'number';
  if (type === 'file') return 'file';
  return 'default';
}
function writeValue(el, opts, value) {
  switch (accessorKind(el, opts)) {
    case 'checkbox': el.checked = !!value; break;
    case 'radio': el.checked = value === (opts.value ?? el.value); break;
    case 'select': el.value = `${value}`; if (el.value !== `${value}`) el.selectedIndex = -1; break;
    case 'number': el.value = value == null ? '' : value; break;
    case 'file': if (value == null || value === '') el.value = ''; break;
    default:
      el.value = value == null ? '' : value;
  }
}
function listen(el, opts, control) {
  const kind = accessorKind(el, opts);
  const onUser = v => {
    control.value = v;
    control.pristine = false;
    if (control.parent) control.parent.markAsDirty();
    control.setValue(v, { emitModelToViewChange: false });
  };
  const handlers = [];
  const on = (ev, fn) => { el.addEventListener(ev, fn); handlers.push([ev, fn]); };
  if (kind === 'checkbox') on('change', () => onUser(el.checked));
  else if (kind === 'radio') on('change', () => onUser(opts.value ?? el.value));
  else if (kind === 'select') on('change', () => onUser(el.value));
  else if (kind === 'file') on('change', () => onUser(el.files && el.files.length ? Array.from(el.files) : ''));
  else if (kind === 'number') on('input', () => onUser(el.value === '' ? null : parseFloat(el.value)));
  else on('input', () => onUser(el.value));
  on('blur', () => control.markAsTouched());
  return () => handlers.forEach(([ev, fn]) => el.removeEventListener(ev, fn));
}

// ---------------------------------------------------------------- FormGroup
export class FormGroup extends AbstractControl {
  constructor(controls = {}, validatorOrOpts = null) {
    const validators = validatorOrOpts && !Array.isArray(validatorOrOpts) && typeof validatorOrOpts === 'object'
      ? validatorOrOpts.validators : validatorOrOpts;
    super(validators);
    this.controls = controls;
    for (const c of Object.values(controls)) c.parent = this;
    this.value = {};
    this._notifier = null;
    this.updateValueAndValidity({ onlySelf: true, emitEvent: false });
  }
  setNotifier(fn) { this._notifier = fn; }
  _forEachChild(fn) { Object.values(this.controls).forEach(fn); }
  _anyChild(fn) { return Object.values(this.controls).some(c => c.enabled && fn(c)); }
  _allChildrenDisabled() {
    const list = Object.values(this.controls);
    return list.length > 0 ? list.every(c => c.disabled) : this.disabled;
  }
  _setUpValue() {
    const v = {};
    for (const [k, c] of Object.entries(this.controls)) if (c.enabled || this.disabled) v[k] = c.value;
    this.value = v;
  }
  getRawValue() {
    const v = {};
    for (const [k, c] of Object.entries(this.controls)) v[k] = c instanceof FormGroup ? c.getRawValue() : c.value;
    return v;
  }
  get(path) {
    const parts = Array.isArray(path) ? path : String(path).split('.');
    let c = this;
    for (const p of parts) { c = c && c.controls ? c.controls[p] : null; if (!c) return null; }
    return c;
  }
  contains(name) { return !!this.controls[name] && this.controls[name].enabled; }
  addControl(name, control) { this.controls[name] = control; control.parent = this; this.updateValueAndValidity(); }
  removeControl(name) { delete this.controls[name]; this.updateValueAndValidity(); }
  setValue(value, options = {}) {
    for (const k of Object.keys(value)) this.controls[k].setValue(value[k], { ...options, onlySelf: true });
    this.updateValueAndValidity(options);
  }
  patchValue(value = {}, options = {}) {
    for (const k of Object.keys(value)) if (this.controls[k]) this.controls[k].patchValue(value[k], { ...options, onlySelf: true });
    this.updateValueAndValidity(options);
  }
  reset(value = {}, options = {}) {
    for (const [k, c] of Object.entries(this.controls)) c.reset(value ? value[k] : null, { ...options, onlySelf: true });
    this.updateValueAndValidity(options);
    this._updatePristine(); this._updateTouched();
    this._notify();
  }
  markAsTouched(opts) { super.markAsTouched(opts); }

  /**
   * Equivalent de RxFormGroup.toFormData() (rxweb) : valeur scalaire -> clé ; tableau ou fichiers ->
   * clés « champ[0] », « champ[1] »… ; valeurs null/undefined ignorées.
   */
  toFormData() {
    const fd = new FormData();
    for (const [k, c] of Object.entries(this.controls)) {
      const v = c.value;
      if (v === null || v === undefined) continue;
      if (Array.isArray(v)) v.forEach((item, i) => fd.append(`${k}[${i}]`, item));
      else fd.append(k, v);
    }
    return fd;
  }

  /**
   * Equivalent de formControlName="name" : props à étaler sur <input>, <select> ou <textarea>.
   * opts.type : type du champ ; opts.value : valeur d'un bouton radio.
   */
  bind(name, opts = {}) {
    const control = this.get(name);
    if (!control) throw new Error(`Cannot find control with name: '${name}'`);
    control._applyAttrValidators(opts);
    const key = `${opts.type || ''}|${opts.select ? 's' : ''}|${opts.value ?? ''}`;
    return { ref: control._ref(key, opts), formcontrolname: name };
  }
}

// ---------------------------------------------------------------- FormBuilder
export const formBuilder = {
  control: (state, validators) => new FormControl(state, validators),
  group(config, options = null) {
    const controls = {};
    for (const [k, v] of Object.entries(config)) {
      if (v instanceof AbstractControl) controls[k] = v;
      else if (Array.isArray(v)) controls[k] = new FormControl(v[0], v[1] ?? null);
      else controls[k] = new FormControl(v);
    }
    return new FormGroup(controls, options);
  },
};

// ---------------------------------------------------------------- Hook React
/** Crée le FormGroup une seule fois et redessine le composant à chaque changement d'état. */
export function useFormGroup(factory) {
  const [, forceRender] = useReducer(x => x + 1, 0);
  const [group] = useState(factory);
  useLayoutEffect(() => {
    group.setNotifier(forceRender);
    return () => group.setNotifier(null);
  }, [group]);
  // après chaque rendu : les options d'une liste peuvent avoir changé -> réécrire la valeur
  // (SelectControlValueAccessor réécrit la valeur quand les <option> changent)
  useLayoutEffect(() => {
    const visit = c => {
      if (c instanceof FormGroup) Object.values(c.controls).forEach(visit);
      else for (const [el, opts] of c._elements) if (el.tagName === 'SELECT') writeValue(el, opts, c.value);
    };
    visit(group);
  });
  return group;
}
