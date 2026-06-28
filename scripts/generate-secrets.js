/**
 * 강력한 난수 생성 스크립트
 * 환경 변수용 시크릿 키 생성
 */

import { randomToken } from '../core/utils/index.js';

// 64바이트 랜덤 토큰 생성
const adminPasswordHash = randomToken(64);
const passwordSalt = randomToken(32);
const jwtSecret = randomToken(64);

console.log('=== Generated Secrets ===');
console.log(`ADMIN_PASSWORD_HASH: ${adminPasswordHash}`);
console.log(`PASSWORD_SALT: ${passwordSalt}`);
console.log(`JWT_SECRET: ${jwtSecret}`);
console.log('\nCopy these values for wrangler secret put commands');
