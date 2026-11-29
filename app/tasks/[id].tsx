import { router, Stack, useLocalSearchParams } from 'expo-router'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useTasks } from '../../src/hooks/useTasks'

export default function TaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const { tasks, deleteTask } = useTasks()

  const task = tasks.find((item) => item.id === Number(id))

  if (!task) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Task not found' }} />

        <Text style={styles.title}>Task not found</Text>
        <Text style={styles.text}>
          No task with id {id}.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>Back</Text>
        </Pressable>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: task.title }} />

      <Text style={styles.title}>{task.title}</Text>

      <Text style={styles.text}>
        This is your task screen.
      </Text>

      <Pressable
        style={styles.deleteButton}
        onPress={() => {
          deleteTask(task.id)
          router.back()
        }}
      >
        <Text style={styles.deleteText}>Delete Task</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 115,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 14,
  },
  text: {
    fontSize: 17,
    marginBottom: 24,
  },
  button: {
    minHeight: 48,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '600',
  },
  deleteButton: {
    minHeight: 48,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteText: {
    fontSize: 17,
    fontWeight: '600',
  },
})