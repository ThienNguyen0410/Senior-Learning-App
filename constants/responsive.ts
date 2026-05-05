import { Dimensions } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

/**
 * Responsive Design Utility for Pixel 5 and other devices
 * Pixel 5 specs: 1080x2340px, 440 DPI
 * This utility provides responsive values based on screen dimensions
 */

export const ResponsiveLayout = {
  // Screen dimensions
  screenWidth,
  screenHeight,
  
  // Responsive margins and padding
  spacing: {
    xs: screenWidth * 0.02,      // ~21px on Pixel 5
    sm: screenWidth * 0.03,      // ~32px on Pixel 5
    md: screenWidth * 0.05,      // ~54px on Pixel 5
    lg: screenWidth * 0.07,      // ~75px on Pixel 5
    xl: screenWidth * 0.1,       // ~108px on Pixel 5
  },
  
  // Responsive font sizes
  fontSize: {
    xs: screenWidth * 0.04,      // ~43px on Pixel 5
    sm: screenWidth * 0.05,      // ~54px on Pixel 5
    md: screenWidth * 0.08,      // ~86px on Pixel 5
    lg: screenWidth * 0.1,       // ~108px on Pixel 5
    xl: screenWidth * 0.12,      // ~130px on Pixel 5
    xxl: screenWidth * 0.15,     // ~162px on Pixel 5
  },
  
  // Responsive height values
  height: {
    xs: screenHeight * 0.01,     // ~23px on Pixel 5
    sm: screenHeight * 0.02,     // ~47px on Pixel 5
    md: screenHeight * 0.03,     // ~70px on Pixel 5
    lg: screenHeight * 0.05,     // ~117px on Pixel 5
    xl: screenHeight * 0.08,     // ~187px on Pixel 5
    full: screenHeight,
  },
  
  // Responsive width values
  widthSize: {
    xs: screenWidth * 0.2,       // ~216px on Pixel 5
    sm: screenWidth * 0.25,      // ~270px on Pixel 5
    md: screenWidth * 0.5,       // ~540px on Pixel 5
    lg: screenWidth * 0.75,      // ~810px on Pixel 5
    full: screenWidth,
  },
  
  // Border radius (responsive but reasonable)
  borderRadius: {
    sm: 10,
    md: 20,
    lg: 30,
    full: 999,
  },
};

export default ResponsiveLayout;
