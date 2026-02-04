import os
from langchain_community.vectorstores import Pinecone as LangchainPinecone
from langchain_ollama import ChatOllama, OllamaEmbeddings
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough
from pinecone import Pinecone, ServerlessSpec

class RAGService:
    def __init__(self):
        self.pinecone_api_key = os.getenv("PINECONE_API_KEY")
        self.pinecone_index_name = os.getenv("PINECONE_INDEX_NAME", "jarvis-index")
        self.ollama_model = os.getenv("OLLAMA_MODEL", "llama3")
        self.ollama_base_url = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
        
        # Initialize Embeddings
        self.embeddings = OllamaEmbeddings(
            model=self.ollama_model,
            base_url=self.ollama_base_url
        )

        # Initialize Pinecone
        if self.pinecone_api_key:
            self.pc = Pinecone(api_key=self.pinecone_api_key)
            # Check if index exists, logic to create can be added here
            # For now, we assume the index exists or we handle it gracefully
        else:
            print("Warning: PINECONE_API_KEY not set. RAG features will be disabled.")

        # Initialize LLM
        self.llm = ChatOllama(
            model=self.ollama_model,
            base_url=self.ollama_base_url
        )

    def query(self, message: str):
        # 1. Retrieve context (simulated if no vector store yet)
        context = "" 
        
        # In a real scenario:
        # if self.pinecone_api_key:
        #     vectorstore = LangchainPinecone.from_existing_index(
        #         index_name=self.pinecone_index_name, embedding=self.embeddings
        #     )
        #     retriever = vectorstore.as_retriever()
        #     docs = retriever.invoke(message)
        #     context = "\n\n".join([d.page_content for d in docs])
        
        # 2. Construct prompt
        template = """Answer the question based only on the following context:
{context}

Question: {question}

If you don't know the answer, just say that you don't know, don't try to make up an answer.
"""
        # If no context, just chat normally
        if not context:
            template = "You are Jarvis, a helpful personal assistant. Answer the user's question: {question}"

        prompt = ChatPromptTemplate.from_template(template)
        
        # 3. Chain
        chain = prompt | self.llm | StrOutputParser()
        
        return chain.invoke({"context": context, "question": message})

rag_service = RAGService()
