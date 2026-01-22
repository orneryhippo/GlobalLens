
export enum Category {
  GEOGRAPHIC = 'Geographic',
  ECONOMIC = 'Economic',
  SOCIAL = 'Social',
  POLITICAL = 'Political',
  ENVIRONMENTAL = 'Environmental'
}

export interface CountryData {
  name: string;
  iso: string;
}

export interface InsightDetail {
  label: string;
  value: string;
  description?: string;
}

export interface CountryInsight {
  countryName: string;
  category: Category;
  summary: string;
  details: InsightDetail[];
}
