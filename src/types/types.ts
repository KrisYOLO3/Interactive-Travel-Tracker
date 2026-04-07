import { type Dispatch, type SetStateAction } from "react";

export type Location = {
    lat: number;
    lng: number;
};

export type NominatiumAddress = {
  city?: string;
  country?: string;
  village?:string;
  town?: string;
  country_code?: string;
}

export type NominatiumResponse = {
  address: NominatiumAddress;
}

export type FormData = {
  country_code?: string;
  city?: string;
  country?: string;
  notes?: string;
  date: string,
}

export type Place = FormData &{
  id: string;
};



export type PlacesContextType = {
  location: Location | null;
  setLocation: (location: Location | null)=> void;
  loading: boolean;
  setLoading: (loading: boolean) =>void;
  formData: FormData | null;
  setFormData: Dispatch<SetStateAction<FormData>>;
  placeForm: Place[];
  setPlaceForm: Dispatch<SetStateAction<Place[]>>;
}

export type Theme = 'light' | 'dark';

export type ThemeContextType = {
  theme: Theme;
  toggleTheme: ()=>void
}



