import AsyncStorage from "@react-native-async-storage/async-storage";


interface SecureStorage {
 state: "joined" | "not_joined";
}

export const secureStorage: SecureStorage = {
  state: "not_joined",
};

export const setSecureStorage = async (key: string, value: string) => {
  await AsyncStorage.setItem(key, value);
};

export const getSecureStorage = async (key: string) => {
  return await AsyncStorage.getItem(key);
};

export const deleteSecureStorage = async (key: string) => {
  await AsyncStorage.removeItem(key);
};


export const setJoined = async () => {
  await setSecureStorage("isJoined", "true");
};

export const getJoined = async () => {
  return await getSecureStorage("isJoined");
};