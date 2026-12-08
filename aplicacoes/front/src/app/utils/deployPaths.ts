// Next Link/useRouter já aplicam basePath. Use estes helpers apenas em URLs nativas.
const FRONT = process.env.NEXT_PUBLIC_AJ_FRONT_BASE || '';
const CENTRAL = process.env.NEXT_PUBLIC_AJ_CATALOG_BASE || '/projeto_14';
export const frontPath = (path: string) => FRONT + path;
export const centralPath = (path: string) => CENTRAL + path;
