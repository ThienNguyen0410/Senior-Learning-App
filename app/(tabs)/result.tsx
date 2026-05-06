import React from "react";
import {
	Dimensions,
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#FFFFFF",
	},
	scrollView: {
		flex: 1,
		backgroundColor: "#0FF017",
	},
	contentSection: {
		backgroundColor: "#E3F2FD",
		paddingTop: screenHeight * 0.08,
		paddingBottom: screenHeight * 0.5,
	},
	congratulationBox: {
		alignItems: "center",
		marginBottom: screenHeight * 0.06,
	},
	congratulationText: {
		color: "#000000",
		fontSize: screenWidth * 0.1,
		textAlign: "center",
		width: screenWidth * 0.8,
	},
	resultBox: {
		alignItems: "center",
		marginBottom: screenHeight * 0.08,
	},
	resultText: {
		color: "#000000",
		fontSize: screenWidth * 0.08,
		fontWeight: "bold",
	},
	progressRow: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: screenHeight * 0.1,
		marginHorizontal: screenWidth * 0.12,
	},
	progressBar: {
		height: screenHeight * 0.05,
		width: screenWidth * 0.6,
		backgroundColor: "#E0E0E0",
		borderColor: "#000000",
		borderRadius: 20,
		borderWidth: 1,
		marginRight: screenWidth * 0.05,
	},
	percentageText: {
		color: "#000000",
		fontSize: screenWidth * 0.08,
	},
	actionRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: screenHeight * 0.4,
		marginLeft: screenWidth * 0.06,
		marginRight: screenWidth * 0.03,
	},
	actionButton: {
		borderRadius: 50,
		paddingVertical: screenHeight * 0.012,
		paddingHorizontal: screenWidth * 0.04,
	},
	retryButton: {
		backgroundColor: "#1A237E",
	},
	continueButton: {
		backgroundColor: "#1E5E21",
	},
	actionButtonText: {
		color: "#FFFFFF",
		fontSize: screenWidth * 0.08,
		fontWeight: "bold",
	},
});

export default function ResultScreen() {
	const router = useRouter();

	// ✅ Lấy params đúng cách (Expo Router)
	const params = useLocalSearchParams();

	const correctCount = Number(params.correctCount) || 0;
	const totalQuestions =  10;
	const percentage = Number(correctCount/totalQuestions) || 0;
	const status = params.status || "fail";

	// 🔄 Retry
	const handleRetry = () => {
		router.replace("/test"); // ❗ không dùng (tabs)
	};

	// ➡️ Continue
	const handleContinue = () => {
		router.replace("/"); // ❗ về index
	};

	// 📊 Progress bar
	const progressWidth = (percentage ) * (screenWidth * 0.6);

	return (
		<SafeAreaView style={styles.container}>
			<ScrollView
				style={styles.scrollView}
				contentContainerStyle={{ flexGrow: 1 }}
			>
				<View style={styles.contentSection}>
					<View style={styles.congratulationBox}>
						<Text style={styles.congratulationText}>
							{status === "pass"
								? "Chúc mừng bạn đạt yêu cầu!"
								: "Bạn cần cố gắng hơn!"}
						</Text>
					</View>

					<View style={styles.resultBox}>
						<Text style={styles.resultText}>
							{`Số câu đúng: ${correctCount}/${totalQuestions}`}
						</Text>
					</View>

					<View style={styles.progressRow}>
						<View style={[styles.progressBar, { overflow: "hidden" }]}>
							<View
								style={{
									height: "100%",
									width: progressWidth,
									backgroundColor:
										status === "pass" ? "#4CAF50" : "#FF9800",
									borderRadius: 20,
								}}
							/>
						</View>
						<Text style={styles.percentageText}>
							{`${percentage*100}%`}
						</Text>
					</View>

					<View style={styles.actionRow}>
						<TouchableOpacity
							style={[styles.actionButton, styles.retryButton]}
							onPress={handleRetry}
						>
							<Text style={styles.actionButtonText}>
								{"Làm lại"}
							</Text>
						</TouchableOpacity>

						<TouchableOpacity
							style={[styles.actionButton, styles.continueButton]}
							onPress={handleContinue}
						>
							<Text style={styles.actionButtonText}>
								{"Tiếp tục"}
							</Text>
						</TouchableOpacity>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}