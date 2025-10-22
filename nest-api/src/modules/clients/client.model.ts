export type ClientModel = {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  photoUrl?: string;
  purchasesCount?: number;
};

export type CreateClientModel = Omit<ClientModel, 'id' | 'purchasesCount'>;
export type UpdateClientModel = Partial<CreateClientModel>;
