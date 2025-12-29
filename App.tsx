import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TextInput, TouchableOpacity } from 'react-native';

const MAX_GUESSES = 8;

// Test players
const testPlayers = [
  { id: '1', name: 'Luka Doncic', team: 'Mavericks', position: 'PG', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Luka_Doncic_2023.jpg/440px-Luka_Doncic_2023.jpg' },
  { id: '2', name: 'Stephen Curry', team: 'Warriors', position: 'PG', imageUrl: '' },
  { id: '3', name: 'Kevin Durant', team: 'Suns', position: 'SF', imageUrl: '' },
  { id: '4', name: 'Giannis Antetokounmpo', team: 'Bucks', position: 'PF', imageUrl: '' },
];

export default function App() {
  const [player] = useState(testPlayers[0]);
  const [players] = useState(testPlayers);
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [gameWon, setGameWon] = useState(false);
  const [streak] = useState(3);

  const handleSearch = (value) => {
    setCurrentGuess(value);
    if (value.length < 2) {
      setSearchResults([]);
      return;
    }
    const filtered = players.filter(
      (p) => p.name.toUpperCase().includes(value.toUpperCase()) && !guesses.some((g) => g.name === p.name)
    );
    setSearchResults(filtered.slice(0, 5));
  };

  const makeGuess = (selectedPlayer) => {
    if (gameWon) return;
    const newGuess = {
      name: selectedPlayer.name,
      team: selectedPlayer.team,
      isCorrect: selectedPlayer.id === player.id,
    };
    setGuesses([...guesses, newGuess]);
    setCurrentGuess('');
    setSearchResults([]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎯 MIRSAD</Text>
        <Text style={styles.streak}>🔥 {streak}</Text>
      </View>

      <View style={styles.imageContainer}>
        {player.imageUrl ? (
          <Image 
            source={{ uri: player.imageUrl }} 
            style={[styles.playerImage, { opacity: gameWon ? 1 : 0.1 }]} 
          />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.questionMark}>?</Text>
          </View>
        )}
      </View>

      {!gameWon && (
        <View style={styles.searchSection}>
          <TextInput
            style={styles.input}
            placeholder="Type player name..."
            value={currentGuess}
            onChangeText={handleSearch}
            placeholderTextColor="#999"
          />
          {searchResults.length > 0 && (
            <View style={styles.results}>
              {searchResults.map((p, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.resultItem}
                  onPress={() => makeGuess(p)}
                >
                  <Text style={styles.resultName}>{p.name}</Text>
                  <Text style={styles.resultTeam}>{p.team}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      )}

      {guesses.length > 0 && (
        <View style={styles.guessesSection}>
          {guesses.map((guess, idx) => (
            <View key={idx} style={[styles.guessItem, guess.isCorrect && styles.correctGuess]}>
              <View>
                <Text style={styles.guessName}>{guess.name}</Text>
                <Text style={styles.guessTeam}>{guess.team}</Text>
              </View>
              {guess.isCorrect && <Text style={styles.checkmark}>✓</Text>}
            </View>
          ))}
        </View>
      )}

      {gameWon && (
        <View style={styles.wonResult}>
          <Text style={styles.resultText}>🎉 Correct! {player.name}</Text>
        </View>
      )}

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>GUESSES</Text>
          <Text style={styles.statValue}>{guesses.length}/{MAX_GUESSES}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>LEFT</Text>
          <Text style={styles.statValue}>{MAX_GUESSES - guesses.length}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>STATUS</Text>
          <Text style={styles.statValue}>{gameWon ? '✓' : '▶'}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 40,
    paddingBottom: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  streak: {
    fontSize: 24,
    marginTop: 10,
  },
  imageContainer: {
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  playerImage: {
    width: 150,
    height: 200,
    borderRadius: 12,
  },
  placeholderImage: {
    width: 150,
    height: 200,
    borderRadius: 12,
    backgroundColor: '#e2e8f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionMark: {
    fontSize: 60,
    color: '#94a3b8',
  },
  searchSection: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  input: {
    borderWidth: 2,
    borderColor: '#1e293b',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
    color: '#1e293b',
  },
  results: {
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
    overflow: 'hidden',
  },
  resultItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  resultName: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#1e293b',
  },
  resultTeam: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  guessesSection: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  guessItem: {
    padding: 12,
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  correctGuess: {
    backgroundColor: '#dcfce7',
  },
  guessName: {
    fontWeight: 'bold',
    color: '#1e293b',
  },
  guessTeam: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  checkmark: {
    fontSize: 20,
    color: '#22c55e',
  },
  wonResult: {
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#dcfce7',
    borderWidth: 2,
    borderColor: '#22c55e',
    marginBottom: 20,
  },
  resultText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  stats: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 30,
    gap: 8,
  },
  stat: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#1e293b',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#64748b',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginTop: 4,
  },
});
