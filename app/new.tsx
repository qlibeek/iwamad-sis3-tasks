import { router } from 'expo-router'
import { useState } from 'react'
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native'
import { useTasks } from '../src/hooks/useTasks'

export default function NewTaskScreen() {
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const { tasks, addTask } = useTasks()

  function handleSave() {
    const trimmed = title.trim()

    if (!trimmed) {
      setMessage('Please enter a task title.')
      return
    }

    const exists = tasks.some(
      (task) => task.title.toLowerCase() === trimmed.toLowerCase()
    )

    if (exists) {
      setMessage('This task already exists.')
      return
    }

    addTask(trimmed)
    router.back()
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>New Task</Text>

      <TextInput
        value={title}
        maxLength={80}
        onChangeText={(value) => {
          setTitle(value)
          setMessage('')
        }}
        placeholder="Task title"
        style={styles.input}
      />

      <Text style={styles.counter}>
        {title.length}/80
      </Text>

      <Pressable
        onPress={handleSave}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>Save Task</Text>
      </Pressable>

      {message !== '' && (
        <Text style={styles.message}>{message}</Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  counter: {
  fontSize: 13,
  marginBottom: 14,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 20,
  },
  input: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: '#999999',
    paddingHorizontal: 14,
    fontSize: 17,
    marginBottom: 14,
  },
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 8,
  },
  buttonPressed: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '600',
  },
  message: {
    marginTop: 14,
    fontSize: 15,
  },
})