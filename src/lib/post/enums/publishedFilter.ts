import { FileTextIcon, FilesIcon, SendIcon } from "lucide-react";

export enum PublishedFilter {
  DRAFT = "false",
  INCLUDE_ALL = "all",
  PUBLISHED = "true",
}

const PUBLISHED_FILTER_LABELS: Record<PublishedFilter, string> = {
  [PublishedFilter.DRAFT]: "Rascunhos",
  [PublishedFilter.INCLUDE_ALL]: "Todos",
  [PublishedFilter.PUBLISHED]: "Publicados",
};

export const publishedFilterOptions = Object.values(PublishedFilter).map(
  (published) => ({
    value: published,
    label: PUBLISHED_FILTER_LABELS[published],
    icon:
      published === PublishedFilter.PUBLISHED
        ? SendIcon
        : published === PublishedFilter.DRAFT
          ? FileTextIcon
          : FilesIcon,
  }),
);
