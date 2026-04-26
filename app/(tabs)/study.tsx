import React from "react";
import { View, ScrollView, Image, Text, TouchableOpacity, } from "react-native";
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
					paddingTop: 43,
				}}>
				<Image
					source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/1245b7b8-448a-4b95-973b-a93e64f78b50"}} 
					resizeMode = {"stretch"}
					style={{
						height: 333,
						marginBottom: 61,
						marginHorizontal: 34,
					}}
				/>
				<View 
					style={{
						backgroundColor: "#EDFFF4",
						borderRadius: 5,
						paddingTop: 32,
						marginBottom: 57,
						marginHorizontal: 28,
					}}>
					<Text 
						style={{
							color: "#000000",
							fontSize: 32,
							marginBottom: 10,
							marginLeft: 49,
						}}>
						{"Cat (n) : con mèo"}
					</Text>
					<View 
						style={{
							flexDirection: "row",
							justifyContent: "space-between",
							marginBottom: 20,
							marginLeft: 6,
							marginRight: 34,
						}}>
						<Image
							source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/d3f5b4f5-381a-4971-85a6-c1a239e334a9"}} 
							resizeMode = {"stretch"}
							style={{
								width: 123,
								height: 123,
							}}
						/>
						<Image
							source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/dbcfdaa1-8070-42f7-89ee-b7d9da0129af"}} 
							resizeMode = {"stretch"}
							style={{
								width: 96,
								height: 96,
								marginTop: 27,
							}}
						/>
					</View>
					<View 
						style={{
							alignSelf: "flex-start",
							flexDirection: "row",
							alignItems: "center",
							marginBottom: 48,
							marginLeft: 25,
						}}>
						<Text 
							style={{
								color: "#000000",
								fontSize: 32,
								marginRight: 131,
							}}>
							{"Nghe"}
						</Text>
						<Text 
							style={{
								color: "#000000",
								fontSize: 32,
							}}>
							{"Nói"}
						</Text>
					</View>
				</View>
				<View 
					style={{
						flexDirection: "row",
						alignItems: "center",
						marginBottom: 25,
						marginLeft: 23,
						marginRight: 35,
					}}>
					<TouchableOpacity 
						style={{
							flex: 1,
							alignItems: "center",
							backgroundColor: "#545151",
							borderRadius: 50,
							paddingVertical: 13,
							marginRight: 42,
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
							flex: 1,
							alignItems: "center",
							backgroundColor: "#2E7D32",
							borderRadius: 50,
							paddingVertical: 8,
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