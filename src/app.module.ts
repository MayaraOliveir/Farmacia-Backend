import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'db_backend_farmacia',
      autoLoadEntities: true,
      synchronize: true, // Cria as tabelas automaticamente (usar só em desenvolvimento)
    }),
  ],
})
export class AppModule {}
