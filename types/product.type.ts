
export interface IProductPayload {
  name: string;
  price: string;
  rating: string;
  collectionTag: string;
  image: File;
}

export interface IProductResponse {
  _id: string,
  name: string;
  price: string;
  rating: string;
  collectionTag: string;
  image: string;
}