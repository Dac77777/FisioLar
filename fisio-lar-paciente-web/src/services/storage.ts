import { AsyncStorage } from 'react-native';

const STORAGE_KEY = 'FisioLarData';

export const saveData = async (data: any) => {
    try {
        const jsonData = JSON.stringify(data);
        await AsyncStorage.setItem(STORAGE_KEY, jsonData);
    } catch (error) {
        console.error('Error saving data', error);
    }
};

export const getData = async () => {
    try {
        const jsonData = await AsyncStorage.getItem(STORAGE_KEY);
        return jsonData ? JSON.parse(jsonData) : null;
    } catch (error) {
        console.error('Error retrieving data', error);
        return null;
    }
};

export const clearData = async () => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Error clearing data', error);
    }
};