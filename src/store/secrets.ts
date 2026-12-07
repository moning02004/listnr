import * as SecureStore from 'expo-secure-store';

// 서버 비밀번호·토큰은 일반 저장소가 아니라 암호화된 SecureStore에 둔다.
// 서버 id마다 하나씩 둔다. SecureStore 키에는 영문·숫자·._- 만 쓸 수 있어서 id를 바꿔 준다.
// (예전 서버는 주소가 id라서 주소로 저장해 둔 값을 그대로 읽는다)
const keyFor = (serverId: string) => 'auth_' + serverId.replace(/[^a-zA-Z0-9._-]/g, '_');

// 매번 비동기로 읽지 않도록 한 번 읽은 값은 메모리에 들고 있는다.
const cache = new Map<string, string | null>();

export async function getSecret(serverId: string): Promise<string | null> {
  if (cache.has(serverId)) return cache.get(serverId) ?? null;
  const value = await SecureStore.getItemAsync(keyFor(serverId));
  cache.set(serverId, value);
  return value;
}

export async function setSecret(serverId: string, value: string | null) {
  cache.set(serverId, value);
  if (value) await SecureStore.setItemAsync(keyFor(serverId), value);
  else await SecureStore.deleteItemAsync(keyFor(serverId));
}
