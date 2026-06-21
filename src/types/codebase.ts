export interface CodeFile {
  path: string;
  name: string;
  language: string;
  content: string;
  category: 'core' | 'data' | 'domain' | 'ui' | 'di' | 'utils' | 'config';
}

export interface FileTreeNode {
  name: string;
  path: string;
  isDirectory: boolean;
  children?: FileTreeNode[];
  file?: CodeFile;
}
