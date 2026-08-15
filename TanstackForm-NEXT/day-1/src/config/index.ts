export const PAGE_SIZE_OPTIONS: number[] = 
  (process.env.NEXT_PUBLIC_PAGE_SIZE_OPTIONS ?? '5,10,20,50')
    .split(',')
    .map(Number);

export const DEFAULT_PAGE_SIZE: number = 
  Number(process.env.NEXT_PUBLIC_DEFAULT_PAGE_SIZE ?? 5);