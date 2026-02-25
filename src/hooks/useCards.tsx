import { useQuery } from '@tanstack/react-query';


interface Card {
  id: number,
  name: string
  city: string,
  info: string,
  price: number,
  img: string[] | string;
  sqrt?: number ;
  date?: string;
  creator?: string;
  address?: string;
  title?: string;
  typeHouse?:string;
  korp?:string;
  hight?:string;
  parking?:string;
  type?:string;
  repair?:string;
  amenities?:string[];
  termsPurchase?:string[];
  masterPlan?:string;
  apartments?: Apartment[]; 

}

interface Apartment {
  id: number;
  complexId: number;   
  complexNumber: number;
  complexName:string; 
  complexPrice?:string;
  complexDiscrib?:string;
  complexType?:string;
  complexToilet?:string;
  complexHight?:string;
  complexFinish?:string;
  complexParking?:string;
  comlexBuilding?:string;
  complexSqrt?:string;
  complexFurn?:string;
  complexApart?:string;
  complexRooms?:string;
  complexLvl?:string;
  complexRepair?:string;
  complexView?:string;
  complexAmenities?:string[];
  complexBuyRent?:string;
  complexEncumbrance?:string;
  compplexAssignation?:string;
  complexProprietorship?:string;
  complexImg?:string;
}

export const useCardsData = () => {
  return useQuery<Card[]>({
    queryKey: ['cards'],
    queryFn: () => fetch(`${import.meta.env.VITE_API_URL}/api/cards`).then(res => res.json())
  });
};
