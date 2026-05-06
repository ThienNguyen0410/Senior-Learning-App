import { router } from "expo-router";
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
		paddingTop: screenHeight * 0.02,
	},
	headerSection: {
		marginBottom: screenHeight * 0.015,
		marginLeft: screenWidth * 0.03,
		marginRight: screenWidth * 0.08,
	},
	exitButton: {
		alignSelf: "flex-start",
		backgroundColor: "#B30B0B",
		borderRadius: 20,
		paddingVertical: screenHeight * 0.008,
		paddingHorizontal: screenWidth * 0.06,
		marginBottom: screenHeight * 0.01,
	},
	exitButtonText: {
		color: "#FFFFFF",
		fontSize: screenWidth * 0.05,
		fontWeight: "bold",
	},
	progressText: {
		alignItems: "flex-end",
	},
	progressTextContent: {
		color: "#0D47A1",
		fontSize: screenWidth * 0.05,
		marginRight: screenWidth * 0.03,
	},
	questionImage: {
		height: screenHeight * 0.4,
		marginLeft: screenWidth * 0.07,
		marginBottom: screenHeight * 0.03,
	},
	questionTitle: {
		alignItems: "center",
		marginBottom: screenHeight * 0.03,
	},
	questionTitleText: {
		color: "#8B0000",
		fontSize: screenWidth * 0.08,
	},
	answerBox: {
		alignItems: "center",
		backgroundColor: "#FFFFFF",
		borderColor: "#BBDEFB",
		borderRadius: 20,
		borderWidth: 2,
		paddingVertical: screenHeight * 0.01,
		marginBottom: screenHeight * 0.03,
		marginHorizontal: screenWidth * 0.06,
	},
	answerBoxSelected: {
		borderColor: "#4CAF50",
		backgroundColor: "#F0FDF4",
	},
	answerBoxCorrect: {
		borderColor: "#4CAF50",
		backgroundColor: "#C8E6C9",
	},
	answerBoxWrong: {
		borderColor: "#F44336",
		backgroundColor: "#FFCDD2",
	},
	answerText: {
		color: "#0D47A1",
		fontSize: screenWidth * 0.08,
	},
	checkButton: {
		alignItems: "center",
		marginBottom: screenHeight * 0.05,
	},
	checkButtonStyle: {
		backgroundColor: "#1E5E21",
		borderRadius: 50,
		paddingVertical: screenHeight * 0.015,
		paddingHorizontal: screenWidth * 0.15,
	},
	checkButtonText: {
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

export default function PracticeScreen() {
	const [currentQuestion, setCurrentQuestion] = useState<any>(null);
	const [questionIndex, setQuestionIndex] = useState(1);
	const [loading, setLoading] = useState(true);
	const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
	const [answered, setAnswered] = useState(false);
	const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
	const [totalQuestions, setTotalQuestions] = useState(10);

	useEffect(() => {
		loadQuestion(questionIndex);
	}, []);

	const loadQuestion = async (questionId: number) => {
		try {
			setLoading(true);
			const response = await fetch(`${API_URL}/practice/questions/${questionId}`);
			const result = await response.json();
			
			if (result.success) {
				setCurrentQuestion(result.data);
				setSelectedAnswer(null);
				setAnswered(false);
				setIsCorrect(null);
			} else {
				Alert.alert("Lỗi", result.message);
			}
		} catch (error: any) {
			Alert.alert("Lỗi kết nối", error.message || "Không thể kết nối tới server");
		} finally {
			setLoading(false);
		}
	};

	const handleSelectAnswer = (index: number) => {
		if (!answered) {
			setSelectedAnswer(index);
		}
	};

	const handleCheckAnswer = async () => {
		if (selectedAnswer === null) {
			Alert.alert("Chưa chọn câu trả lời", "Vui lòng chọn một đáp án");
			return;
		}

		try {
			setLoading(true);
			const response = await fetch(`${API_URL}/practice/questions/${questionIndex}/check`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ answer: selectedAnswer })
			});
			const result = await response.json();
			
			if (result.success) {
				setIsCorrect(result.isCorrect);
				setAnswered(true);
			}
		} catch (error: any) {
			Alert.alert("Lỗi", error.message);
		} finally {
			setLoading(false);
		}
	};

	const handleNext = async () => {
		try {
			setLoading(true);
			const response = await fetch(`${API_URL}/practice/questions/${questionIndex}/next`);
			const result = await response.json();
			
			if (result.success) {
				setCurrentQuestion(result.data);
				setQuestionIndex(result.data.id);
				setSelectedAnswer(null);
				setAnswered(false);
				setIsCorrect(null);
			}
		} catch (error: any) {
			Alert.alert("Lỗi", error.message);
		} finally {
			setLoading(false);
		}
	};

	const handleExit = () => {
		Alert.alert("Xác nhận", "Bạn có chắc muốn thoát?", [
			{ text: "Hủy", onPress: () => {} },
			{ text: "Thoát", onPress: () => router.push("/(tabs)/index" as never) }
		]);
	};

	if (loading && !currentQuestion) {
		return (
			<SafeAreaView style={styles.loadingContainer}>
				<ActivityIndicator size="large" color="#0D47A1" />
			</SafeAreaView>
		);
	}

	if (!currentQuestion) {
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
				<View style={styles.headerSection}>
					<TouchableOpacity
						style={styles.exitButton}
						onPress={handleExit}>
						<Text style={styles.exitButtonText}>{"Thoát"}</Text>
					</TouchableOpacity>
					<View style={styles.progressText}>
						<Text style={styles.progressTextContent}>
							{`Bài ${questionIndex}/${totalQuestions}`}
						</Text>
					</View>
					<Image
						source={{ uri: currentQuestion.image }}
						resizeMode="stretch"
						style={styles.questionImage}
					/>
				</View>
				<View style={styles.questionTitle}>
					<Text style={styles.questionTitleText}>{currentQuestion.question}</Text>
				</View>
				{currentQuestion.options.map((option: string, index: number) => (
					<TouchableOpacity
						key={index}
						style={[
							styles.answerBox,
							selectedAnswer === index && styles.answerBoxSelected,
							answered && index === currentQuestion.correctAnswer && styles.answerBoxCorrect,
							answered && selectedAnswer === index && !isCorrect && styles.answerBoxWrong
						]}
						onPress={() => handleSelectAnswer(index)}
						disabled={answered}>
						<Text style={styles.answerText}>{option}</Text>
					</TouchableOpacity>
				))}
				<View style={styles.checkButton}>
					<TouchableOpacity
						style={styles.checkButtonStyle}
						onPress={answered ? handleNext : handleCheckAnswer}
						disabled={loading}>
						<Text style={styles.checkButtonText}>
							{answered ? "Câu tiếp theo" : "Kiểm tra"}
						</Text>
					</TouchableOpacity>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}