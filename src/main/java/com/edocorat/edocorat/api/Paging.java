package com.edocorat.edocorat.api;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

/** Pagination « Django REST » : ?limit=&offset= -> {count, next, previous, results}. */
public final class Paging {
    public static final int DEFAULT_LIMIT = 50;
    private Paging() {}

    /** Page décrite par limit/offset (l'offset n'a pas besoin d'être un multiple de limit). */
    public static Pageable of(Integer limit, Integer offset) {
        int l = (limit == null || limit <= 0) ? DEFAULT_LIMIT : Math.min(limit, 500);
        int o = (offset == null || offset < 0) ? 0 : offset;
        return new OffsetPageRequest(o, l);
    }

    public static <T> Map<String, Object> result(Page<T> page, Pageable pageable, Function<T, Object> mapper) {
        return result(page.getTotalElements(), page.getContent(), pageable, mapper);
    }

    public static <T> Map<String, Object> result(long count, List<T> items, Pageable pageable, Function<T, Object> mapper) {
        long offset = pageable.getOffset();
        int limit = pageable.getPageSize();
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("count", count);
        m.put("next", offset + limit < count ? url(limit, offset + limit) : null);
        m.put("previous", offset > 0 ? url(limit, Math.max(0, offset - limit)) : null);
        m.put("results", items.stream().map(mapper).toList());
        return m;
    }

    /** Résultat paginé sur une liste déjà chargée en mémoire. */
    public static <T> Map<String, Object> ofList(List<T> all, Pageable pageable, Function<T, Object> mapper) {
        int from = (int) Math.min(pageable.getOffset(), all.size());
        int to = Math.min(from + pageable.getPageSize(), all.size());
        return result(all.size(), all.subList(from, to), pageable, mapper);
    }

    private static String url(int limit, long offset) {
        try {
            return ServletUriComponentsBuilder.fromCurrentRequest()
                    .replaceQueryParam("limit", limit).replaceQueryParam("offset", offset).build().toUriString();
        } catch (IllegalStateException e) {
            return "?limit=" + limit + "&offset=" + offset;
        }
    }

    /** PageRequest basé sur un offset arbitraire. */
    static final class OffsetPageRequest extends PageRequest {
        private final long offset;
        OffsetPageRequest(long offset, int limit) { super(0, limit, org.springframework.data.domain.Sort.unsorted()); this.offset = offset; }
        @Override public long getOffset() { return offset; }
    }
}
