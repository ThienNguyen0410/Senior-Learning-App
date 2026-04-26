import React from "react";
import { View, ScrollView, Text, Image, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default (props:any) => {

	return (
		<SafeAreaView 
			style={{
				flex: 1,
				backgroundColor: "#E3F2FD",
			}}>
			<ScrollView  
				style={{
					flex: 1,
					backgroundColor: "#E3F2FD",
					paddingVertical: 1,
				}}>
				<View 
					style={{
						backgroundColor: "#F0FDF4",
						borderRadius: 20,
						paddingVertical: 27,
						paddingHorizontal: 19,
						marginHorizontal: 22,
					}}>
					<Text 
						style={{
							color: "#000000",
							fontSize: 46,
						}}>
						{"Bây giờ chúng ta sẽ cùng..."}
					</Text>
				</View>
				<View 
					style={{
						alignItems: "center",
						marginBottom: 1,
					}}>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/cf633915-0430-45b2-92d4-0abe2eb3880f"}} 
						resizeMode = {"stretch"}
						style={{
							width: 117,
							height: 117,
						}}
					/>
				</View>
				<View 
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
						backgroundColor: "#2F53AD",
						borderRadius: 20,
						marginBottom: 89,
						marginHorizontal: 26,
						shadowColor: "#00000040",
						shadowOpacity: 0.3,
						shadowOffset: {
						    width: 0,
						    height: 4
						},
						shadowRadius: 4,
						elevation: 4,
					}}>
					<Text 
						style={{
							color: "#FFFFFF",
							fontSize: 48,
							fontWeight: "bold",
							marginTop: 33,
							marginLeft: 31,
						}}>
						{"Học bài "}
					</Text>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/c6a9ea3e-b17f-46f0-acbf-b1e51094124d"}} 
						resizeMode = {"stretch"}
						style={{
							width: 84,
							height: 84,
							marginVertical: 10,
							marginRight: 10,
						}}
					/>
				</View>


				
                <View 
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
						backgroundColor: "#2F53AD",
						borderRadius: 20,
						marginBottom: 89,
						marginHorizontal: 26,
						shadowColor: "#00000040",
						shadowOpacity: 0.3,
						shadowOffset: {
						    width: 0,
						    height: 4
						},
						shadowRadius: 4,
						elevation: 4,
					}}>
					<Text 
						style={{
							color: "#FFFFFF",
							fontSize: 48,
							fontWeight: "bold",
							marginTop: 33,
							marginLeft: 31,
                            textAlignVertical: "center"
						}}>
						{"Luyện tập "}
					</Text>


					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/5a57af0e-62dc-4568-a47b-c8f457e74511"}} 
						resizeMode = {"stretch"}
						style={{
							width: 84,
							height: 84,
							marginVertical: 10,
							marginRight: 10,
						}}
					/>
				</View>


				<View 
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
						alignItems: "center",
						backgroundColor: "#2F53AD",
						borderRadius: 20,
						paddingVertical: 14,
						marginLeft: 22,
						marginRight: 33,
						shadowColor: "#00000040",
						shadowOpacity: 0.3,
						shadowOffset: {
						    width: 0,
						    height: 4
						},
						shadowRadius: 4,
						elevation: 4,
					}}>
					<Text 
						style={{
							color: "#FFFFFF",
							fontSize: 48,
							fontWeight: "bold",
							marginLeft: 35,
                            textAlignVertical:"center"
						}}>
						{"Kiểm tra"}
					</Text>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b8aa7d49-99c5-47f9-bd45-7e9fefac4d03"}} 
						resizeMode = {"stretch"}
						style={{
							width: 74,
							height: 74,
						}}
					/>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}