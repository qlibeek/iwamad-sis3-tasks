import { Link, router } from 'expo-router'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable'
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
} from 'react-native-reanimated'
import { useTasks } from '../src/hooks/useTasks'

export default function TasksScreen() {
  const { tasks, deleteTask } = useTasks()

  return (
    <View style={styles.container}>
      <Text style={styles.count}>
        {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
      </Text>

      <Text style={styles.hint}>
        Swipe left to delete a task.
      </Text>

      <Link href="/new" asChild>
        <Pressable style={styles.addButton}>
          <Text style={styles.addButtonText}>+ New Task</Text>
        </Pressable>
      </Link>

      {tasks.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No tasks yet.</Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Animated.View
              entering={FadeIn}
              exiting={FadeOut}
              layout={LinearTransition}
            >
              <Swipeable
                friction={2}
                renderRightActions={() => (
                  <Pressable
                    style={styles.deleteAction}
                    onPress={() => deleteTask(item.id)}
                  >
                    <Text style={styles.deleteText}>Delete</Text>
                  </Pressable>
                )}
              >
                <Pressable
                  style={({ pressed }) => [
                    styles.task,
                    pressed && styles.taskPressed,
                  ]}
                  onPress={() => router.push(`/tasks/${item.id}`)}
                >
                  <Text style={styles.taskTitle}>{item.title}</Text>
                  <Text style={styles.openText}>Tap to open</Text>
                </Pressable>
              </Swipeable>
            </Animated.View>
          )}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 105,
  },
  count: {
  fontSize: 15,
  marginBottom: 8,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 6,
  },
  hint: {
    fontSize: 14,
    marginBottom: 16,
  },
  addButton: {
    minHeight: 48,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 16,
  },
  addButtonText: {
    fontSize: 17,
    fontWeight: '600',
  },
  list: {
    paddingBottom: 30,
  },
  task: {
    minHeight: 64,
    padding: 16,
    borderWidth: 1,
    borderColor: '#cccccc',
    backgroundColor: '#ffffff',
    marginBottom: 10,
  },
  taskPressed: {
    opacity: 0.6,
  },
  taskTitle: {
    fontSize: 19,
    fontWeight: '600',
  },
  openText: {
    marginTop: 5,
    fontSize: 13,
  },
  deleteAction: {
    minHeight: 64,
    width: 90,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#d32f2f',
  },
  deleteText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 18,
  },
})