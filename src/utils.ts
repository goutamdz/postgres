import { Client } from 'pg';

export async function getClient() {
    const client = new Client("postgresql://neondb_owner:npg_4saEpmun3vOx@ep-orange-surf-a1p68yym-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'");
    console.log("Connecting to the database...");
    await client.connect();
    console.log("Connected to the database");
    return client;
}
