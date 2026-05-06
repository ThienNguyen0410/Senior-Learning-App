import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const API_URL = "http://172.18.112.91:3000/api";

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#FFFFFF",
	},
	scrollView: {
		flex: 1,
		backgroundColor: "#E3F2FD",
		paddingTop: screenHeight * 0.05,
	},
	wordImage: {
		height: screenHeight * 0.4,
		marginBottom: screenHeight * 0.08,
		marginHorizontal: screenWidth * 0.08,
	},
	definitionBox: {
		backgroundColor: "#EDFFF4",
		borderRadius: 5,
		paddingTop: screenHeight * 0.04,
		marginBottom: screenHeight * 0.08,
		marginHorizontal: screenWidth * 0.07,
	},
	definitionText: {
		color: "#000000",
		fontSize: screenWidth * 0.08,
		marginBottom: screenHeight * 0.015,
		marginLeft: screenWidth * 0.12,
	},
	iconRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		marginBottom: screenHeight * 0.025,
		marginLeft: screenWidth * 0.015,
		marginRight: screenWidth * 0.08,
	},
	iconImage: {
		width: screenWidth * 0.27,
		height: screenWidth * 0.27,
	},
	secondIconImage: {
		width: screenWidth * 0.21,
		height: screenWidth * 0.21,
		marginTop: screenHeight * 0.035,
	},
	actionRow: {
		alignSelf: "flex-start",
		flexDirection: "row",
		alignItems: "center",
		marginBottom: screenHeight * 0.07,
		marginLeft: screenWidth * 0.06,
	},
	actionText: {
		color: "#000000",
		fontSize: screenWidth * 0.08,
		marginRight: screenWidth * 0.3,
	},
	actionButton: {
		alignItems: "center",
		borderRadius: 50,
		paddingVertical: screenHeight * 0.017,
		paddingHorizontal: screenWidth * 0.12,
	},
	prevButton: {
		backgroundColor: "#545151",
	},
	nextButton: {
		backgroundColor: "#2E7D32",
	},
	buttonText: {
		color: "#FFFFFF",
		fontSize: screenWidth * 0.08,
		fontWeight: "bold",
	},
	loadingContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#E3F2FD",
	},
});

export default function StudyScreen() {
	const [currentWord, setCurrentWord] = useState<any>(null);
	const [index, setIndex] = useState(1);
	const [loading, setLoading] = useState(true);
	const [totalWords, setTotalWords] = useState(0);

	useEffect(() => {
		// Bật speaker mode khi app load
		Audio.setAudioModeAsync({
			playsInSilentModeIOS: true,
			staysActiveInBackground: true,
			shouldDuckAndroid: false,
		}).catch(e => console.log("Audio setup error:", e));

		loadWord(index);
	}, []);

	const loadWord = async (wordId: number) => {
		try {
			setLoading(true);
			const response = await fetch(`${API_URL}/study/words/${wordId}`);
			const result = await response.json();
			
			if (result.success) {
				setCurrentWord(result.data);
			} else {
				Alert.alert("Lỗi", result.message);
			}
		} catch (error: any) {
			Alert.alert("Lỗi kết nối", error.message || "Không thể kết nối tới server");
			console.log("Error:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleNext = async () => {
		try {
			setLoading(true);
			const response = await fetch(`${API_URL}/study/words/${index}/next`);
			const result = await response.json();
			
			if (result.success) {
				setCurrentWord(result.data);
				setIndex(result.data.id);
			} else {
				Alert.alert("Lỗi", result.message);
			}
		} catch (error: any) {
			Alert.alert("Lỗi kết nối", error.message);
		} finally {
			setLoading(false);
		}
	};

	const handlePrev = async () => {
		try {
			setLoading(true);
			const response = await fetch(`${API_URL}/study/words/${index}/prev`);
			const result = await response.json();
			
			if (result.success) {
				setCurrentWord(result.data);
				setIndex(result.data.id);
			} else {
				Alert.alert("Lỗi", result.message);
			}
		} catch (error: any) {
			Alert.alert("Lỗi kết nối", error.message);
		} finally {
			setLoading(false);
		}
	};

	const handleSpeak = async () => {
		if (!currentWord) return;
		try {
			// Set audio mode to allow speaker
			await Audio.setAudioModeAsync({
				playsInSilentModeIOS: true,
				staysActiveInBackground: true,
				shouldDuckAndroid: false,
			});

			// Phát âm thanh với mức volume cao
			await Speech.speak(currentWord.word, {
				language: 'en',
				pitch: 1.2,        // Tần số cao
				rate: 0.7,         // Phát chậm hơn - rõ và to hơn
				volume: 1.0,       // Âm lượng tối đa (0.0 - 1.0)
				onDone: () => {
					console.log("Phát âm thanh xong");
				},
			});
		} catch (error: any) {
			console.error("TTS Error:", error);
			Alert.alert("Lỗi", "Không thể phát âm thanh: " + error.message);
		}
	};

	if (loading && !currentWord) {
		return (
			<SafeAreaView style={styles.loadingContainer}>
				<ActivityIndicator size="large" color="#0D47A1" />
			</SafeAreaView>
		);
	}

	if (!currentWord) {
		return (
			<SafeAreaView style={styles.container}>
				<View style={styles.loadingContainer}>
					<Text>Không có dữ liệu</Text>
				</View>
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView style={styles.container}>
			<ScrollView
				style={styles.scrollView}
				contentContainerStyle={{ paddingBottom: screenHeight * 0.05 }}>
				<Image
					source={{ uri: currentWord.image }}
					resizeMode="stretch"
					style={styles.wordImage}
				/>
				<View style={styles.definitionBox}>
					<Text style={styles.definitionText}>
						{`${currentWord.word} (${currentWord.type}) : ${currentWord.meaning}`}
					</Text>
					<View style={styles.iconRow}>
						<TouchableOpacity onPress={handleSpeak}>
							<Image
								source={{ uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/d3f5b4f5-381a-4971-85a6-c1a239e334a9" }}
								resizeMode="stretch"
								style={styles.iconImage}
							/>
						</TouchableOpacity>
						<Image
							source={{ uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/dbcfdaa1-8070-42f7-89ee-b7d9da0129af" }}
							resizeMode="stretch"
							style={styles.secondIconImage}
						/>
					</View>
					<View style={styles.actionRow}>
						<Text style={styles.actionText}>{"Nghe"}</Text>
						<Text style={styles.actionText}>{"Nói"}</Text>
					</View>
				</View>
				<View
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
						alignItems: "center",
						marginBottom: screenHeight * 0.04,
						marginLeft: screenWidth * 0.05,
						marginRight: screenWidth * 0.08,
					}}>
					<TouchableOpacity
						style={[styles.actionButton, styles.prevButton]}
						onPress={handlePrev}
						disabled={loading}>
						<Text style={styles.buttonText}>{"Trước"}</Text>
					</TouchableOpacity>
					<TouchableOpacity
						style={[styles.actionButton, styles.nextButton]}
						onPress={handleNext}
						disabled={loading}>
						<Text style={styles.buttonText}>{"Kế tiếp"}</Text>
					</TouchableOpacity>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}