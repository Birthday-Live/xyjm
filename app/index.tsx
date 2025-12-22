import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { useMemo, useState } from "react";
import {
  Alert,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Index() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const encodeToHtmlEntities = (text: string) => {
    let result = "";
    for (const char of text) {
      const codePoint = char.codePointAt(0);
      if (codePoint === undefined) continue;
      result += `&#${codePoint};`;
    }
    return result;
  };

  const handleConfirm = () => {
    setOutput(encodeToHtmlEntities(input));
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
  };

  const handleCopy = async () => {
    if (!output.trim()) {
      Alert.alert("提示", "暂无可复制内容");
      return;
    }
    await Clipboard.setStringAsync(output);
    Alert.alert("已复制到剪贴板");
  };

  const repoUrl = "https://github.com/zmrlft/jiamiya";
  const handleOpenRepo = async () => {
    try {
      const supported = await Linking.canOpenURL(repoUrl);
      if (!supported) {
        Alert.alert("提示", "无法打开链接");
        return;
      }
      await Linking.openURL(repoUrl);
    } catch {
      Alert.alert("提示", "无法打开链接");
    }
  };

  const inputCount = input.length;
  const outputCount = output.length;
  const outputPlaceholder = useMemo(
    () => (output ? output : "加密或解密后的结果将显示在这里..."),
    [output]
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Image
            source={require("../assets/images/newicon.png")}
            style={{ width: 35, height: 35 }}
            resizeMode="cover"
          />
        </View>
        <Text style={styles.title}>加密鸭海鲜对话加密</Text>
      </View>
      <Text style={styles.subtitle}>
        用于在海鲜市场保护您的隐私信息 · 避免账号违规
      </Text>

      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionBar} />
          <Text style={styles.sectionTitle}>输入文本</Text>
        </View>
        <View style={styles.inputBox}>
          <TextInput
            style={styles.input}
            placeholder="填写您想避免违规的消息内容"
            placeholderTextColor="#9aa0a6"
            value={input}
            onChangeText={setInput}
            multiline
            maxLength={500}
            textAlignVertical="top"
          />
          <Text style={styles.counter}>{inputCount}/500 字符</Text>
        </View>

        <View style={styles.buttonRow}>
          <Pressable
            style={[styles.actionButton, styles.encryptButton]}
            onPress={handleConfirm}
          >
            <Text style={styles.encryptButtonText}>加密消息</Text>
          </Pressable>
          <Pressable
            style={[styles.actionButton, styles.copyButton]}
            onPress={handleCopy}
          >
            <Text style={styles.copyButtonText}>复制结果</Text>
          </Pressable>
        </View>

        <Pressable style={styles.clearButton} onPress={handleClear}>
          <Text style={styles.clearButtonText}>清空</Text>
        </Pressable>

        <View style={styles.sectionHeader}>
          <View style={styles.sectionBar} />
          <Text style={styles.sectionTitle}>输出结果</Text>
        </View>
        <View style={styles.outputBox}>
          <Text style={styles.outputText}>{outputPlaceholder}</Text>
          <Text style={styles.counter}>{outputCount} 字符</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionBar} />
          <MaterialCommunityIcons
            name="lightbulb-on-outline"
            size={18}
            color="#f4b51f"
          />
          <Text style={styles.sectionTitle}>使用说明</Text>
        </View>
        <Text style={styles.tipText}>
          <Text style={styles.tipHighlight}>加密功能：</Text>
          将普通文本转换为海鲜市场防封文本，使其无法识别为敏感信息
          <Text style={styles.tipHighlight}>使用须知：</Text>
          本应用完全免费，仅用于改进您的海鲜市场使用体验，请勿用于非法用途！全部代码已开源在{" "}
          <Text
            style={styles.link}
            onPress={handleOpenRepo}
            accessibilityRole="link"
          >
            {repoUrl}
          </Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f7f3ef",
    paddingHorizontal: 18,
    paddingVertical: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 16,
  },
  headerIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#fff7db",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#ffe6a6",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#222222",
  },
  subtitle: {
    marginTop: 8,
    textAlign: "center",
    fontSize: 13,
    color: "#8a8a8a",
  },
  card: {
    marginTop: 18,
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 18,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  sectionBar: {
    width: 4,
    height: 16,
    borderRadius: 4,
    backgroundColor: "#f4b51f",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2d2d2d",
  },
  inputBox: {
    backgroundColor: "#f7f7f7",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#efefef",
    padding: 12,
  },
  input: {
    marginTop: 10,
    minHeight: 130,
    fontSize: 16,
    color: "#1f1f1f",
  },
  counter: {
    marginTop: 10,
    textAlign: "right",
    fontSize: 12,
    color: "#a0a0a0",
  },
  buttonRow: {
    marginTop: 18,
    flexDirection: "row",
    gap: 14,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 999,
    alignItems: "center",
  },
  encryptButton: {
    backgroundColor: "#f4b51f",
    shadowColor: "#f4b51f",
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  encryptButtonText: {
    color: "#3a2a00",
    fontSize: 16,
    fontWeight: "700",
  },
  copyButton: {
    backgroundColor: "#1f1f1f",
  },
  copyButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  clearButton: {
    marginTop: 12,
    alignSelf: "flex-end",
  },
  clearButtonText: {
    color: "#8a8a8a",
    fontSize: 13,
  },
  outputBox: {
    backgroundColor: "#f7f7f7",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#efefef",
    padding: 12,
    minHeight: 120,
  },
  outputText: {
    fontSize: 15,
    color: "#5a5a5a",
    lineHeight: 22,
  },
  tipText: {
    fontSize: 14,
    color: "#6b6b6b",
    lineHeight: 22,
  },
  tipHighlight: {
    color: "#f4b51f",
    fontWeight: "700",
  },
  link: {
    color: "#2563eb",
    textDecorationLine: "underline",
  },
});
