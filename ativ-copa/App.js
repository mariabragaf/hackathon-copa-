import { useEffect, useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    FlatList,
    Image,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
    useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const DATA_URL = 'https://db-copa-mariaemanu.vercel.app/db.json';

export default function App() {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { width } = useWindowDimensions();
    const numColumns = width >= 760 ? 2 : 1;

    useEffect(() => {
        const loadTeams = async () => {
            try {
                const response = await fetch(DATA_URL);
                if (!response.ok) {
                    throw new Error(`Falha na requisição: ${response.status}`);
                }
                const json = await response.json();
                console.log('Dados carregados:', json);
                setTeams(json);
            } catch (err) {
                console.error(err);
                setError('Não foi possível carregar os dados. Verifique a URL do GitHub Raw.');
            } finally {
                setLoading(false);
            }
        };

        loadTeams();
    }, []);

    const renderItem = ({ item }) => (
        <View style={[styles.card, { flex: 1, marginHorizontal: numColumns > 1 ? 8 : 0 }]}>
            <Text style={styles.group}>Grupo {item.grupo}</Text>
            <Text style={styles.teamName}>{item.selecao}</Text>
            {item.bandeira ? <Image source={{ uri: item.bandeira }} style={styles.flag} /> : null}
            <TouchableOpacity
                style={styles.button}
                onPress={() => Alert.alert('Aposta', `Você apostou no ${item.selecao}!`)}>
                <Text style={styles.buttonText}>Apostar</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Dashboard da Copa</Text>

            {loading && <ActivityIndicator size="large" color="#007700" style={styles.loader} />}
            {error && <Text style={styles.errorText}>{error}</Text>}

            <FlatList
                data={teams}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                numColumns={numColumns}
                columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : null}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    !loading && !error ? (
                        <Text style={styles.emptyText}>Nenhum time encontrado.</Text>
                    ) : null
                }
            />

            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eef7ff',
        paddingTop: 40,
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#014f86',
        marginBottom: 16,
        textAlign: 'center',
    },
    loader: {
        marginVertical: 24,
    },
    listContent: {
        paddingBottom: 24,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
        minWidth: 0,
    },
    group: {
        fontSize: 14,
        fontWeight: '700',
        color: '#03506f',
        marginBottom: 6,
    },
    teamName: {
        fontSize: 20,
        fontWeight: '700',
        color: '#012a4a',
        marginBottom: 12,
    },
    flag: {
        width: '100%',
        height: 120,
        borderRadius: 12,
        resizeMode: 'cover',
        marginBottom: 12,
    },
    button: {
        backgroundColor: '#028090',
        borderRadius: 10,
        paddingVertical: 12,
        alignItems: 'center',
    },
    buttonText: {
        color: '#ffffff',
        fontWeight: '700',
        fontSize: 16,
    },
    errorText: {
        color: '#a41623',
        textAlign: 'center',
        marginBottom: 16,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 32,
        color: '#555',
    },
});
