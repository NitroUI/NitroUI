export interface TagInputTag {
  id: string;
  label: string;
}

export interface TagInputProps {
  value?: TagInputTag[];
  onChange?: (tags: TagInputTag[]) => void;
  placeholder?: string;
  label?: string;
  description?: string;
  disabled?: boolean;
  maxTags?: number;
  allowDuplicates?: boolean;
  error?: boolean;
  errorMessage?: string;
  separator?: string | string[];
  className?: string;
  id?: string;
}
