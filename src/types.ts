export type Gender = '男生' | '女生';
export type Species = '狗' | '猫';
export type FilterOption = '全部' | '狗' | '猫';

export interface Pet {
  id: string;
  name: string;
  species: Species;
  breed: string;
  age: string;
  gender: Gender;
  description: string;
  healthStatus: string;
  imageUrl: string;
}
