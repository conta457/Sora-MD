import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {verify} from 'node:crypto';
const key="-----BEGIN PUBLIC KEY-----\nMCowBQYDK2VwAyEA5yaGOOYlYdzibIckDqysxnHTsN45qXczmcHYDPCmGH4=\n-----END PUBLIC KEY-----\n";
const token='eyJuYW1lIjoiU29yYS1NRCIsImlkIjoic29yYS1tZCJ9', signature='clB3GilO7OsbnxWaR9P/+EVBYCvDYnXiu/HGPFs6GIlNwv6E6QUBEH1uxC3MO5FZ3/NvRkpksf3u40+pgt5JBw==';
export function loadConfig(root){
 const bytes=Buffer.from(token,'base64');
 if(!verify(null,bytes,key,Buffer.from(signature,'base64')))throw Error('Identidade do bot inválida.');
 const brand=JSON.parse(bytes.toString('utf8'));
 const config=JSON.parse(readFileSync(resolve(root,'config.json'),'utf8'));
 return {...config,...brand,version:'19.0.0'};
}
