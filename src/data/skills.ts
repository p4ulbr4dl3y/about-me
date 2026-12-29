export interface Skill {
  name: string
  icon: string
}

export interface SkillGroup {
  id: string
  label: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'ml',
    label: 'ml / cv',
    skills: [
      { name: 'PyTorch', icon: '/assets/icons/pytorch.svg' },
      { name: 'Ultralytics', icon: '/assets/icons/ultralytics.svg' },
      { name: 'Hugging Face', icon: '/assets/icons/huggingface.svg' },
      { name: 'OpenCV', icon: '/assets/icons/opencv.svg' },
      { name: 'scikit-learn', icon: '/assets/icons/scikitlearn.svg' },
      { name: 'Pandas', icon: '/assets/icons/pandas.svg' },
      { name: 'NumPy', icon: '/assets/icons/numpy.svg' },
      { name: 'Jupyter', icon: '/assets/icons/jupyter.svg' },
      { name: 'Gradio', icon: '/assets/icons/gradio.svg' },
    ],
  },
  {
    id: 'data',
    label: 'data / streaming',
    skills: [
      { name: 'Apache Kafka', icon: '/assets/icons/apachekafka.svg' },
      { name: 'Apache Spark', icon: '/assets/icons/apachespark.svg' },
      { name: 'Hadoop', icon: '/assets/icons/hadoop.svg' },
      { name: 'PostgreSQL', icon: '/assets/icons/postgresql.svg' },
      { name: 'Cassandra', icon: '/assets/icons/cassandra.svg' },
      { name: 'Redis', icon: '/assets/icons/redis.svg' },
      { name: 'Qdrant', icon: '/assets/icons/qdrant.svg' },
      { name: 'MQTT', icon: '/assets/icons/mqtt.svg' },
    ],
  },
  {
    id: 'tools',
    label: 'tools / infra',
    skills: [
      { name: 'Python', icon: '/assets/icons/python.svg' },
      { name: 'FastAPI', icon: '/assets/icons/fastapi.svg' },
      { name: 'FastMCP', icon: '/assets/icons/fastmcp.svg' },
      { name: 'Textual', icon: '/assets/icons/textual.svg' },
      { name: 'LangChain', icon: '/assets/icons/langchain.svg' },
      { name: 'Ollama', icon: '/assets/icons/ollama.svg' },
      { name: 'Docker', icon: '/assets/icons/docker.svg' },
      { name: 'Prometheus', icon: '/assets/icons/prometheus.svg' },
      { name: 'Grafana', icon: '/assets/icons/grafana.svg' },
    ],
  },
]
