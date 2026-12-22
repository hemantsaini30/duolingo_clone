import { useRef, useState, type ComponentRef } from "react";
import { KeyboardAvoidingView, Modal, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import { fontFamily } from "@/theme";

const CODE_LENGTH = 6;

type VerificationModalProps = {
  visible: boolean;
  email: string;
  onClose: () => void;
  // Called as soon as the last digit is entered, with the full code
  onComplete: (code: string) => void;
};

export function VerificationModal({ visible, email, onClose, onComplete }: VerificationModalProps) {
  const [code, setCode] = useState("");
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const handleChange = (text: string) => {
    const digits = text.replace(/\D/g, "").slice(0, CODE_LENGTH);
    setCode(digits);

    if (digits.length === CODE_LENGTH) {
      setCode("");
      onComplete(digits);
    }
  };

  const handleClose = () => {
    setCode("");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
      onShow={() => inputRef.current?.focus()}
    >
      {/* The KeyboardAvoidingView lifts the card above the number pad */}
      <KeyboardAvoidingView behavior="padding" style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />

        <View className="w-full rounded-[28px] bg-background px-6 pb-6 pt-8">
          <Text className="text-center font-poppins-bold text-[22px] text-text-primary">Check your email</Text>
          <Text className="mt-2 text-center font-poppins text-[14px] leading-[22px] text-text-secondary">
            We sent a verification code to{" "}
            <Text className="font-poppins-medium text-text-primary">{email || "your email"}</Text>. Enter the 6-digit code
            below.
          </Text>

          {/* Six boxes for display. The real (invisible) input sits on top and receives the typing. */}
          <View className="mt-6 h-[60px]">
            <View className="flex-row justify-between">
              {Array.from({ length: CODE_LENGTH }, (_, index) => (
                <View
                  key={index}
                  className={`h-[60px] w-[46px] items-center justify-center rounded-2xl border bg-surface ${
                    index === code.length ? "border-lingua-deep-purple" : "border-border"
                  }`}
                >
                  <Text className="font-poppins-semibold text-[24px] text-text-primary">{code[index] ?? ""}</Text>
                </View>
              ))}
            </View>
            <TextInput
              ref={inputRef}
              value={code}
              onChangeText={handleChange}
              keyboardType="number-pad"
              maxLength={CODE_LENGTH}
              textContentType="oneTimeCode"
              autoComplete="one-time-code"
              caretHidden
              underlineColorAndroid="transparent"
              style={styles.hiddenInput}
            />
          </View>

          <TouchableOpacity activeOpacity={0.7} onPress={handleClose} className="mt-5 items-center py-2">
            <Text className="font-poppins-medium text-[14px] text-text-secondary">Cancel</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "rgba(13, 19, 43, 0.5)",
  },
  hiddenInput: {
    ...StyleSheet.absoluteFill,
    opacity: 0,
    fontFamily: fontFamily.regular,
  },
});
