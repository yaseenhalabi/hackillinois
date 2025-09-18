import React, { useMemo } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

const { width, height } = Dimensions.get("window");

type Star = {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
};

type SpaceBackgroundProps = {
  starCount?: number;
  color?: string;
  brightness?: number;
};

const SpaceBackground = ({
  starCount = 100,
  color = "#ffffff",
  brightness = 1,
}: SpaceBackgroundProps) => {
  const stars = useMemo(() => {
    const starArray: Star[] = [];
    for (let i = 0; i < starCount; i++) {
      starArray.push({
        id: i,
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1 + 0.5,
        opacity: (Math.random() * 0.8 + 0.2) * brightness,
      });
    }
    return starArray;
  }, [starCount, brightness]);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg height={height} width={width}>
        {stars.map((star) => (
          <Circle
            key={star.id}
            cx={star.x}
            cy={star.y}
            r={star.size}
            fill={color}
            opacity={star.opacity}
          />
        ))}
      </Svg>
    </View>
  );
};

export default SpaceBackground;
