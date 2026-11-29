import { Picker } from '@react-native-picker/picker';
import { StyleSheet, View } from "react-native";



type Props = {
  options: string[];
  value: string | null;
  onChange: (v: string) => void;
}

export default function DropDown({options, value, onChange}: Props) {
   console.log("rendered");
  return (
              <View style={styles.dropEntry}>
                <Picker
                  selectedValue={value ?? ''}
                  onValueChange={(itemValue) => {
                    if(itemValue !== '') onChange(itemValue)
                  }}
                  style={styles.picker}
                  >
                  <Picker.Item 
                    key="Choose from below"
                    label="Choose from below"
                    value="Make a selection"
                  />  
                  {options.map((o) => (
                    <Picker.Item
                    key={o}
                    label={o}
                    value={o}
                    style={styles.dropDownText}
                    />
                  ))}

                </Picker>
            </View>
    );
}

const styles = StyleSheet.create({
    entry: {
    fontSize: 14,
    lineHeight: 22,
    color: '#CCCCCC',
    textAlign: 'center',
    },
  dropEntry: {
    backgroundColor: '#81B29A',
    width: 240, 
    borderRadius: 16,
    overflow: 'hidden',
  },
  picker: {
    color: "#CCCCCC",
    backgroundColor: "#81B29A"
  },
  dropDownText: {
    fontSize: 14,
    color: '#CCCCCC',
  },
});