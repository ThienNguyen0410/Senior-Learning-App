import React from "react";
import { View, ScrollView, TouchableOpacity, Text, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default (props:any) => {
	return (
		<SafeAreaView 
			style={{
				flex: 1,
				backgroundColor: "#FFFFFF",
			}}>
			<ScrollView  
				style={{
					flex: 1,
					backgroundColor: "#E3F2FD",
					paddingTop: 32,
				}}>
				<View 
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
						alignItems: "center",
						marginBottom: 39,
						marginHorizontal: 8,
					}}>
					<TouchableOpacity 
						style={{
							backgroundColor: "#B30B0B",
							borderRadius: 20,
							paddingVertical: 6,
							paddingHorizontal: 24,
						}} onPress={()=>alert('Pressed!')}>
						<Text 
							style={{
								color: "#FFFFFF",
								fontSize: 20,
								fontWeight: "bold",
							}}>
							{"Thoát"}
						</Text>
					</TouchableOpacity>
					<View 
						style={{
							backgroundColor: "#1E5E21",
							borderRadius: 20,
							paddingTop: 8,
							paddingHorizontal: 16,
						}}>
						<Text 
							style={{
								color: "#FFFFFF",
								fontSize: 20,
								fontWeight: "bold",
							}}>
							{"Nộp bài"}
						</Text>
					</View>
				</View>
				<TouchableOpacity 
					style={{
						alignItems: "center",
						backgroundColor: "#F0FDF4",
						borderRadius: 20,
						paddingVertical: 40,
						marginBottom: 42,
						marginHorizontal: 21,
					}} onPress={()=>alert('Pressed!')}>
					<Text 
						style={{
							color: "#000000",
							fontSize: 48,
						}}>
						{"Cat nghĩa là?"}
					</Text>
				</TouchableOpacity>
				<TouchableOpacity 
					style={{
						alignItems: "center",
						backgroundColor: "#FFFFFF",
						borderColor: "#BBDEFB",
						borderRadius: 20,
						borderWidth: 2,
						paddingVertical: 20,
						marginBottom: 42,
						marginHorizontal: 19,
					}} onPress={()=>alert('Pressed!')}>
					<Text 
						style={{
							color: "#0D47A1",
							fontSize: 32,
						}}>
						{"A. Mèo"}
					</Text>
				</TouchableOpacity>
				<TouchableOpacity 
					style={{
						alignItems: "center",
						backgroundColor: "#FFFFFF",
						borderColor: "#BBDEFB",
						borderRadius: 20,
						borderWidth: 2,
						paddingVertical: 20,
						marginBottom: 39,
						marginHorizontal: 19,
					}} onPress={()=>alert('Pressed!')}>
					<Text 
						style={{
							color: "#0D47A1",
							fontSize: 32,
						}}>
						{"B. Chó"}
					</Text>
				</TouchableOpacity>
				<TouchableOpacity 
					style={{
						alignItems: "center",
						backgroundColor: "#FFFFFF",
						borderColor: "#BBDEFB",
						borderRadius: 20,
						borderWidth: 2,
						paddingVertical: 20,
						marginBottom: 42,
						marginHorizontal: 22,
					}} onPress={()=>alert('Pressed!')}>
					<Text 
						style={{
							color: "#0D47A1",
							fontSize: 32,
						}}>
						{"C. Cá"}
					</Text>
				</TouchableOpacity>
				<TouchableOpacity 
					style={{
						alignItems: "center",
						backgroundColor: "#FFFFFF",
						borderColor: "#BBDEFB",
						borderRadius: 20,
						borderWidth: 2,
						paddingVertical: 20,
						marginBottom: 95,
						marginHorizontal: 22,
					}} onPress={()=>alert('Pressed!')}>
					<Text 
						style={{
							color: "#0D47A1",
							fontSize: 32,
						}}>
						{"D. Bò"}
					</Text>
				</TouchableOpacity>
				<View 
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
						alignItems: "center",
						marginBottom: 48,
						marginHorizontal: 13,
					}}>
					<TouchableOpacity 
						style={{
							backgroundColor: "#545151",
							borderRadius: 50,
							paddingVertical: 13,
							paddingHorizontal: 27,
						}} onPress={()=>alert('Pressed!')}>
						<Text 
							style={{
								color: "#FFFFFF",
								fontSize: 32,
								fontWeight: "bold",
							}}>
							{"Trước"}
						</Text>
					</TouchableOpacity>
					<TouchableOpacity 
						style={{
							backgroundColor: "#1E5E21",
							borderRadius: 50,
							paddingVertical: 7,
							paddingHorizontal: 18,
						}} onPress={()=>alert('Pressed!')}>
						<Text 
							style={{
								color: "#FFFFFF",
								fontSize: 32,
								fontWeight: "bold",
							}}>
							{"Kế tiếp"}
						</Text>
					</TouchableOpacity>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}