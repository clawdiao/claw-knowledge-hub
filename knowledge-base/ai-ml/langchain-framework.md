# Desenvolvimento de Agentes com LangChain

## O que é LangChain?

Framework para construir aplicações powered by LLMs. Facilita:
- RAG (Retrieval-Augmented Generation)
- Agentes com ferramentas
- Memory (conversation history)
- Chains (sequências de operações)
- Custom prompts

---

## Componentes Principais

### 1. Models
- **LLMs:** GPT-4, Claude, Llama 2 via API ou local (Ollama)
- **Chat Models:** conversacionais (com mensagens system, human, AI)
- **Text Embedding Models:** para RAG (OpenAI embeddings, Cohere, HuggingFace)

### 2. Prompts
- **PromptTemplate:** variáveis dinâmicas
- **ChatPromptTemplate:** para chat models
- **Few-shot PromptTemplate:** exemplos no prompt

**Exemplo:**
```python
from langchain.prompts import PromptTemplate

template = """
You are a {role}. Answer the question: {question}

Context: {context}
"""
prompt = PromptTemplate.from_template(template)
```

### 3. Chains
Sequência de chamadas (pode ser LLM + ferramentas).

**Exemplos:**
- SimpleSequentialChain: output de um é input do próximo
- LLMChain: prompt + LLM
- RouterChain: escolhe próxima baseado input

### 4. Agents
LLM que decide **quando** e **como** usar ferramentas.

#### Ferramentas (Tools)
Defina funções Python que o agente pode chamar:

```python
from langchain.tools import Tool

def search_web(query: str) -> str:
    # implementar busca
    return result

tools = [
    Tool(
        name="Web Search",
        func=search_web,
        description="Buscar informações atuais na web"
    )
]
```

#### Agent Types
- **zero-shot-react-description:** usa ReAct, decide ferramentas com base em descrição
- **openai-functions:** usa function calling da OpenAI
- **conversational-react-description:** mantém memória de conversa

### 5. Memory
- **ConversationBufferMemory:** armazena todo histórico
- **ConversationBufferWindowMemory:** janela de K mensagens
- **ConversationSummaryMemory:** resume conversa longa
- **EntityMemory:** lembra informações sobre entidades específicas

### 6. Document Loaders & Vector Stores (RAG)

#### Loaders
Carregue dados de múltiplas fontes:
- TextFileLoader, PDFLoader, UnstructuredURLLoader
- Notion, GoogleDrive, S3, Web (BeautifulSoup)

#### Text Splitters
Divida documentos em chunks (para embedding):
- RecursiveCharacterTextSplitter
- MarkdownHeaderTextSplitter

#### Vector Stores (para busca semântica)
- **Chroma** (embutido, simplificado)
- **Pinecone** (managed cloud)
- **Weaviate** (open-source, vector + graph)
- **Qdrant** (Rust-based, rápido)
- **FAISS** (Facebook, local)

**Workflow RAG:**
1. Load documents
2. Split into chunks
3. Embed chunks (OpenAI embeddings, HuggingFace)
4. Store in vector DB
5. Retrieve relevant chunks (semantic search)
6. Feed retrieved context + question to LLM

---

## Exemplo Prático: Chatbot com RAG

```python
from langchain.document_loaders import TextLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Chroma
from langchain.chat_models import ChatOpenAI
from langchain.chains import RetrievalQA
from langchain.memory import ConversationBufferMemory

# 1. Load & split
loader = TextLoader('docs/manual.txt')
documents = loader.load()
texts = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200).split_documents(documents)

# 2. Embed & store
embeddings = OpenAIEmbeddings()
vectorstore = Chroma.from_documents(texts, embeddings, persist_directory='./db')

# 3. Create QA chain
llm = ChatOpenAI(model='gpt-4', temperature=0)
qa = RetrievalQA.from_chain_type(
    llm=llm,
    chain_type='stuff',
    retriever=vectorstore.as_retriever(search_kwargs={'k': 4}),
    memory=ConversationBufferMemory(memory_key='chat_history')
)

# 4. Query
result = qa.run('Qual o prazo de garantia?')
```

---

## Agent with Tools Example

```python
from langchain.agents import initialize_agent, AgentType
from langchain.tools import Tool
from langchain.chat_models import ChatOpenAI

# Definir ferramentas
tools = [
    Tool(
        name="Search",
        func=search_web,
        description="Buscar informações na internet. Útil para perguntas sobre eventos recentes."
    ),
    Tool(
        name="Calculator",
        func=calculator,
        description="Calcular matemática. Útil para operações numéricas."
    )
]

llm = ChatOpenAI(temperature=0, model='gpt-4')
agent = initialize_agent(
    tools=tools,
    llm=llm,
    agent=AgentType.CONVERSATIONAL_REACT_DESCRIPTION,
    memory=ConversationBufferMemory(memory_key='chat_history'),
    verbose=True
)

agent.run("Qual o preço de ação da Apple hoje e quanto rende 100 ações?")
```

---

## Custom Chains

```python
from langchain.chains import LLMChain
from langchain.prompts import PromptTemplate

prompt = PromptTemplate(
    input_variables=['product', 'audience'],
    template="Crie um anúncio para {product} direcionado a {audience}."
)
chain = LLMChain(llm=llm, prompt=prompt)
ad = chain.run(product='curso de programação', audience='iniciantes')
```

---

## Callbacks & Tracing

LangChain oferece callbacks para logging, tracing, monitoramento:

```python
from langchain.callbacks import StdOutCallbackHandler

handler = StdOutCallbackHandler()
llm.generate(prompts, callbacks=[handler])
```

**LangSmith** (LangChain cloud) — tracing avançado, dataset management, evaluation.

---

## Boas Práticas

1. **Prompt Engineering:** Mesmo com框架, prompts ainda importam. Teste variações.
2. **Temperature:** 0 para exatidão (facts), 0.7-1 para criatividade.
3. **Limite de tokens:** Gerenciar contexto (não exceder límite do modelo).
4. **Error handling:** Fallbacks se LLM falhar.
5. **Cost control:** Cache resultados, limita tokens, use modelos menores quando possível.
6. **Security:** Validate tool inputs (code injection, SQL injection nas ferramentas).
7. **Testing:** Unit tests para chains/agents.

---

## Deploy

- **API:** FastAPI/Flask que usa LangChain
- **Streamlit:** UI rápida para protótipos
- **LangServe:** (antigo FastAPI) — server específico para LangChain
- **Dockerize** e deploy em cloud (AWS, GCP, Railway)

---

## Ecossistema

- **LlamaIndex:** focado em RAG/organização de dados
- **AutoGen:** multi-agent conversations da Microsoft
- **CrewAI:** framework de agentes especializados colaborativos
- **Haystack:** similar, focado em search/RAG

---

## Quando NÃO usar LangChain

- Simples single LLM call → use API diretamente
- Performance crítica (overhead do LangChain)
- Quer controle total (debugging difícil)
- Alternativas melhores para seu caso específico

---

## Recursos de Aprendizado

- **Documentação oficial:** https://python.langchain.com/docs/
- ** tutorials/recipes:** repositório github/langchain-ai/langchain
- **YouTube:** canal LangChain (webinars, demos)
- **Curso:** "LangChain: Chat with Your Data" (DeepLearning.AI)

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
