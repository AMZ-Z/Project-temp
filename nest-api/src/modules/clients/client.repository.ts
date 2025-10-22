import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientEntity } from './client.entity';
import { ClientModel, CreateClientModel, UpdateClientModel } from './client.model';

@Injectable()
export class ClientRepository {
  constructor(
    @InjectRepository(ClientEntity)
    private readonly repo: Repository<ClientEntity>,
  ) {}

  public async listClients(): Promise<ClientModel[]> {
    return this.repo.find();
  }

  public async getClientById(id: string): Promise<ClientModel | null> {
    return this.repo.findOne({ where: { id } });
  }

  public async createClient(input: CreateClientModel): Promise<ClientModel> {
    return this.repo.save(this.repo.create(input));
  }

  public async updateClient(id: string, input: UpdateClientModel): Promise<ClientModel> {
    await this.repo.update({ id }, input);
    const updated = await this.getClientById(id);
    if (!updated) throw new Error('Client not found');
    return updated;
  }

  public async deleteClient(id: string): Promise<void> {
    await this.repo.delete({ id });
  }
}
