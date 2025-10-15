import { createPosition } from "@/apis/position.api";
import { useAppDispatch } from "@/hooks/useRedux";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import PositionForm from "../../../components/PositionForm";
import { Position } from "../../../types";

export default function AddPositionScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleAddPosition = async (
    data: Omit<Position, "id" | "createdAt">
  ) => {
    try {
      await dispatch(
        createPosition({
          positionName: data.positionName,
          description: data.description,
          positionStatus: data.positionStatus,
        })
      );
      if (router.canGoBack()) router.back();
    } catch (e) {
      console.error("Create position failed", e);
    }
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <PositionForm onSubmit={handleAddPosition} submitButtonText="Thêm vị trí" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
});
