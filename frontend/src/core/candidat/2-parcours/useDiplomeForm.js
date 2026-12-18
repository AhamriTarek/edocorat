// Logique commune des 13 formulaires de diplômes (bac, bts, c-ingenieur, deug, deust,
// doctorat-medecine, dts, dut, licence, licence-pro, master, master-pro, master-st).
// Dans l'Angular, chaque composant répète exactement ce code (constructeur, ngOnInit, onSubmit,
// onFileSelected) ; le rendu (JSX + CSS) reste propre à chaque composant.
import { useEffect, useState } from 'react';
import swal from 'sweetalert';
import TypeAnnexeEnum from '../../../enums/TypeAnnexeEnum';
import { getDiplomes, addDiplome, updateDiplome } from '../../../services/candidat/candidatParcoursService';
import { getCountries } from '../../../services/candidat/countriesService';
import { mentions } from '../../../services/candidat/candidatService';
import { FormControl, FormGroup, Validators, useFormGroup } from '../../../shared/forms/ngForms';

const DIPLOME_FILE = 'dfile';
const RELEVE_FILE = 'rfile';
const nomDuFichier = pathFile => pathFile.substring(pathFile.lastIndexOf('/') + 1);

/** @param {string} type valeur de DiplomeType (ex. DiplomeType.BAC) */
export default function useDiplomeForm(type) {
  const [countries, setCountries] = useState(undefined);
  const [isFetchingInfo, setIsFetchingInfo] = useState(true);
  const [errorText, setErrorText] = useState(undefined);
  const [isUpdating, setIsUpdating] = useState(false);
  const [diplomeFileLink, setDiplomeFileLink] = useState(undefined);
  const [releveFileLink, setReleveFileLink] = useState(undefined);
  const [diplomeExists, setDiplomeExists] = useState(false);
  const [diplome, setDiplome] = useState(undefined);
  const form = useFormGroup(() => new FormGroup({
    intitule: new FormControl(type),
    type: new FormControl(type),
    dateCommission: new FormControl('', [Validators.required]),
    pays: new FormControl('', [Validators.required]),
    ville: new FormControl('', [Validators.required]),
    province: new FormControl('', [Validators.required]),
    mention: new FormControl('', [Validators.required]),
    etablissement: new FormControl('', [Validators.required]),
    specialite: new FormControl('', [Validators.required]),
    moyen_generale: new FormControl('', [Validators.required]),
    diplomeFile: new FormControl('', [Validators.required]),
    relevefile: new FormControl('', [Validators.required]),
  }));

  // ngOnInit
  useEffect(() => {
    let cancelled = false;
    getCountries().then(res => {
      if (!cancelled) setCountries(res.data);
    });
    getDiplomes(type)
      .then(d => {
        if (cancelled) return;
        if (d) {
          setDiplome(d);
          setDiplomeExists(true);
          form.controls['dateCommission'].setValue(d.dateCommission);
          form.controls['pays'].setValue(d.pays);
          form.controls['ville'].setValue(d.ville);
          form.controls['province'].setValue(d.province);
          form.controls['mention'].setValue(d.mention);
          form.controls['etablissement'].setValue(d.etablissement);
          form.controls['specialite'].setValue(d.specialite);
          form.controls['moyen_generale'].setValue(d.moyen_generale);
          form.controls['diplomeFile'].removeValidators(Validators.required);
          form.controls['relevefile'].removeValidators(Validators.required);
          d.annexes.forEach(annexe => {
            if (annexe.typeAnnexe == TypeAnnexeEnum.DIPLOME) {
              setDiplomeFileLink(nomDuFichier(annexe.pathFile));
            } else if (annexe.typeAnnexe == TypeAnnexeEnum.RELEVE) {
              setReleveFileLink(nomDuFichier(annexe.pathFile));
            }
          });
          form.updateValueAndValidity();
        }
      })
      .finally(() => {
        if (!cancelled) setIsFetchingInfo(false);
      });
    return () => { cancelled = true; };
  }, [form, type]);

  const onSubmit = () => {
    setIsUpdating(true);
    const formData = form.toFormData();
    formData.set('diplomeFile', formData.get('diplomeFile[0]'));
    formData.set('releveFile', formData.get('relevefile[0]'));
    formData.delete('releveFile[0]');
    formData.delete('diplomeFile[0]');
    const erreur = () => setErrorText("Une erreur s'est produite de notre côté, réessayez plus tard.");
    if (!diplomeExists) {
      addDiplome(formData)
        .then(() => {
          swal({ icon: 'success' });
        })
        .catch(erreur)
        .finally(() => setIsUpdating(false));
    } else {
      if (formData.get('diplomeFile') === 'null') {
        formData.delete('diplomeFile');
      }
      if (formData.get('releveFile') === 'null') {
        formData.delete('releveFile');
      }
      updateDiplome(formData, diplome.id)
        .then(() => swal({ icon: 'success' }))
        .catch(erreur)
        .finally(() => setIsUpdating(false));
    }
  };

  const onFileSelected = (event, fileType) => {
    setErrorText(undefined);
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.size > 4194304) {
        if (fileType === DIPLOME_FILE) {
          form.controls['diplomeFile'].setValue('');
          setErrorText('La taille du fichier du diplome ne peut pas être supérieure à 4 Mo');
        } else if (fileType === RELEVE_FILE) {
          form.controls['relevefile'].setValue('');
          setErrorText('La taille du fichier du releve ne peut pas être supérieure à 4 Mo');
        }
        return;
      }
    }
  };

  return { form, countries, mentions, isFetchingInfo, errorText, isUpdating, diplomeFileLink, releveFileLink, diplome, diplomeExists, onSubmit, onFileSelected };
}
