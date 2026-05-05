import { useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const API_URL = "http://192.168.1.50:3000/api";

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#FFFFFF",
	},
	scrollView: {
		flex: 1,
		backgroundColor: "#E3F2FD",
		paddingTop: screenHeight * 0.04,
	},
	headerRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: screenHeight * 0.05,
		marginHorizontal: screenWidth * 0.02,
		paddingHorizontal: screenWidth * 0.02,
	},
	exitButton: {
		backgroundColor: "#B30B0B",
		borderRadius: 20,
		paddingVertical: screenHeight * 0.008,
		paddingHorizontal: screenWidth * 0.06,
	},
	submitButton: {
		backgroundColor: "#1E5E21",
		borderRadius: 20,
		paddingVertical: screenHeight * 0.01,
		paddingHorizontal: screenWidth * 0.04,
	},
	headerButtonText: {
		color: "#FFFFFF",
		fontSize: screenWidth * 0.05,
		fontWeight: "bold",
	},
	progressText: {
		color: "#0D47A1",
		fontSize: screenWidth * 0.05,
		fontWeight: "bold",
	},
	questionBox: {
		alignItems: "center",
		backgroundColor: "#F0FDF4",
		borderRadius: 20,
		paddingVertical: screenHeight * 0.05,
		marginBottom: screenHeight * 0.05,
		marginHorizontal: screenWidth * 0.05,
	},
	questionText: {
		color: "#000000",
		fontSize: screenWidth * 0.12,
		fontWeight: "bold",
	},
	answerBox: {
		alignItems: "center",
		backgroundColor: "#FFFFFF",
		borderColor: "#BBDEFB",
		borderRadius: 20,
		borderWidth: 2,
		paddingVertical: screenHeight * 0.025,
		marginBottom: screenHeight * 0.05,
		marginHorizontal: screenWidth * 0.05,
	},
	answerBoxSelected: {
		borderColor: "#4CAF50",
		backgroundColor: "#F0FDF4",
	},
	answerText: {
		color: "#0D47A1",
		fontSize: screenWidth * 0.08,
	},
	footerRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: screenHeight * 0.06,
		marginHorizontal: screenWidth * 0.03,
		paddingHorizontal: screenWidth * 0.03,
	},
	footerButton: {
		borderRadius: 50,
		paddingVertical: screenHeight * 0.016,
		paddingHorizontal: screenWidth * 0.07,
	},
	prevButton: {
		backgroundColor: "#545151",
	},
	nextButton: {
		backgroundColor: "#1E5E21",
	},
	footerButtonText: {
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

export default function TestScreen() {
	const [currentQuestion, setCurrentQuestion] = useState<any>(null);
	const [questionIndex, setQuestionIndex] = useState(1);
	const [loading, setLoading] = useState(true);
	const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
	const [answers, setAnswers] = useState<{ [key: number]: number }>({});
	const [totalQuestions, setTotalQuestions] = useState(10);
	const navigation = useNavigation()
	const router = useRouter()
	useEffect(() => {
		loadQuestion(questionIndex);
	}, []);

	const loadQuestion = async (questionId: number) => {
		try {
			setLoading(true);
			const response = await fetch(`${API_URL}/test/questions/${questionId}`);
			const result = await response.json();
			
			if (result.success) {
				setCurrentQuestion(result.data);
				// Restore selected answer if already answered
				const savedAnswer = answers[questionId];
				setSelectedAnswer(savedAnswer !== undefined ? savedAnswer : null);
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
		setSelectedAnswer(index);
		setAnswers({
			...answers,
			[questionIndex]: index
		});
	};

	const handleNext = async () => {
		try {
			setLoading(true);
			const response = await fetch(`${API_URL}/test/questions/${questionIndex}/next`);
			const result = await response.json();
			
			if (result.success) {
				setCurrentQuestion(result.data);
				setQuestionIndex(result.data.id);
				const savedAnswer = answers[result.data.id];
				setSelectedAnswer(savedAnswer !== undefined ? savedAnswer : null);
			}
		} catch (error: any) {
			Alert.alert("Lỗi", error.message);
		} finally {
			setLoading(false);
		}
	};

	const handlePrev = async () => {
		try {
			setLoading(true);
			const response = await fetch(`${API_URL}/test/questions/${questionIndex}/prev`);
			const result = await response.json();
			
			if (result.success) {
				setCurrentQuestion(result.data);
				setQuestionIndex(result.data.id);
				const savedAnswer = answers[result.data.id];
				setSelectedAnswer(savedAnswer !== undefined ? savedAnswer : null);
			}
		} catch (error: any) {
			Alert.alert("Lỗi", error.message);
		} finally {
			setLoading(false);
		}
	};

	const handleSubmit = () => {
		Alert.alert("Xác nhận", "Bạn chắc chắn muốn nộp bài?", [
			{ text: "Hủy", onPress: () => {} },
			{
				text: "Nộp bài",
				onPress: async () => {
					try {
						setLoading(true);
						const response = await fetch(`${API_URL}/test/submit`, {
							method: 'POST',
							headers: { 'Content-Type': 'application/json' },
							body: JSON.stringify({ answers })
						});
						const result = await response.json();
						
						if (result.success) {
							// Navigate to result screen with params
							router.push({
								pathname: "/result",
								params: {
									correctCount: result.correctCount,
									totalQuestions: result.totalQuestions,
									percentage: result.percentage,
									status: result.status
								}
							} as never);
						}
					} catch (error: any) {
						Alert.alert("Lỗi", error.message);
					} finally {
						setLoading(false);
					}
				}
			}
		]);
	};

	const handleExit = () => {
		Alert.alert("Xác nhận", "Bạn có chắc muốn thoát mà chưa nộp bài?", [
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
				contentContainerStyle={{ paddingBottom: screenHeight * 0.06 }}>
				<View style={styles.headerRow}>
					<TouchableOpacity
						style={styles.exitButton}
						onPress={handleExit}>
						<Text style={styles.headerButtonText}>{"Thoát"}</Text>
					</TouchableOpacity>
					<Text style={styles.progressText}>
						{`Câu ${questionIndex}/${totalQuestions}`}
					</Text>
					<TouchableOpacity
						style={styles.submitButton}
						onPress={handleSubmit}
						disabled={loading}>
						<Text style={styles.headerButtonText}>{"Nộp bài"}</Text>
					</TouchableOpacity>
				</View>
				<View style={styles.questionBox}>
					<Text style={styles.questionText}>{currentQuestion.question}</Text>
				</View>
				{currentQuestion.options.map((option: string, index: number) => (
					<TouchableOpacity
						key={index}
						style={[
							styles.answerBox,
							selectedAnswer === index && styles.answerBoxSelected
						]}
						onPress={() => handleSelectAnswer(index)}
						disabled={loading}>
						<Text style={styles.answerText}>{option}</Text>
					</TouchableOpacity>
				))}
				<View style={styles.footerRow}>
					<TouchableOpacity
						style={[styles.footerButton, styles.prevButton]}
						onPress={handlePrev}
						disabled={loading}>
						<Text style={styles.footerButtonText}>{"Trước"}</Text>
					</TouchableOpacity>
					<TouchableOpacity
						style={[styles.footerButton, styles.nextButton]}
						onPress={handleNext}
						disabled={loading}>
						<Text style={styles.footerButtonText}>{"Kế tiếp"}</Text>
					</TouchableOpacity>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}