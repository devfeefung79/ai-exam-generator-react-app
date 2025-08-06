import { Exam, ExamApiObject } from "@/models/Exam";

export const sampleExamApiResponse: ExamApiObject = {
    id: null,
    exam_title: "Microservice Learning Plan Mock Exam",
    total_questions: 50,
    difficulty: "Mixed",
    estimated_completion_minutes: 75,
    question_types: ["True/False", "Multiple Choice", "Short Answer"],
    questions: [
        {
            id: 1,
            type: "Multiple Choice",
            difficulty: "Easy",
            question:
                "Which of the following is a primary characteristic of microservices architecture?",
            options: [
                "Monolithic deployment",
                "Centralized data management",
                "Independent deployability",
                "Tight coupling",
            ],
            correct_answer: "Independent deployability",
            explanation:
                "Independent deployability means each microservice can be deployed, updated, and scaled independently without affecting other services.",
        },
        {
            id: 2,
            type: "True/False",
            difficulty: "Easy",
            question:
                "Microservices are always more appropriate than monolithic applications for any project size.",
            correct_answer: "False",
            explanation:
                "Microservices are appropriate in certain contexts, especially for large, complex systems requiring high scalability and fault tolerance. For smaller projects, monoliths might be simpler to start with.",
        },
        {
            id: 3,
            type: "Short Answer",
            difficulty: "Easy",
            question:
                "Name one key benefit of adopting a microservices architecture.",
            sample_answer:
                "Scalability, Fault tolerance, Faster development, Technology heterogeneity, Independent development teams.",
        },
        {
            id: 4,
            type: "Multiple Choice",
            difficulty: "Medium",
            question:
                "Which design pattern acts as a single entry point for all clients consuming services in a microservices architecture?",
            options: [
                "Circuit Breaker",
                "Service Discovery",
                "API Gateway",
                "Event-Driven Architecture",
            ],
            correct_answer: "API Gateway",
            explanation:
                "The API Gateway pattern provides a single, unified entry point for clients, routing requests to appropriate services and potentially handling cross-cutting concerns.",
        },
        {
            id: 5,
            type: "True/False",
            difficulty: "Medium",
            question:
                "The Circuit Breaker pattern is primarily used to prevent unauthorized access to microservices.",
            correct_answer: "False",
            explanation:
                "The Circuit Breaker pattern is used to prevent cascading failures in distributed systems by stopping repeated requests to a failing service.",
        },
        {
            id: 6,
            type: "Short Answer",
            difficulty: "Medium",
            question:
                "What is the main purpose of Service Discovery in a microservices environment?",
            sample_answer:
                "To allow client services to find the network location of other service instances, typically through a registry.",
        },
        {
            id: 7,
            type: "Multiple Choice",
            difficulty: "Easy",
            question:
                "Which framework is widely used for building RESTful microservices in Java?",
            options: [
                "Django",
                "Ruby on Rails",
                "Spring Boot",
                "Node.js Express",
            ],
            correct_answer: "Spring Boot",
            explanation:
                "Spring Boot simplifies the creation of stand-alone, production-grade Spring applications that you can 'just run', making it popular for microservices.",
        },
        {
            id: 8,
            type: "True/False",
            difficulty: "Easy",
            question: "RESTful APIs are typically designed to be stateless.",
            correct_answer: "True",
            explanation:
                "REST (Representational State Transfer) is an architectural style for distributed hypermedia systems. A key constraint is that the server should not store any client state; each request from a client to server must contain all of the information necessary to understand the request.",
        },
        {
            id: 9,
            type: "Short Answer",
            difficulty: "Medium",
            question:
                "What is meant by 'service-to-service communication' in microservices?",
            sample_answer:
                "It refers to how different microservices interact with each other, typically using lightweight protocols like HTTP/REST or message brokers.",
        },
        {
            id: 10,
            type: "Multiple Choice",
            difficulty: "Easy",
            question:
                "Which tool is primarily used for packaging microservices into containers?",
            options: ["Kubernetes", "Prometheus", "Docker", "Grafana"],
            correct_answer: "Docker",
            explanation:
                "Docker allows developers to package applications and their dependencies into lightweight, portable containers.",
        },
        {
            id: 11,
            type: "True/False",
            difficulty: "Easy",
            question:
                "Kubernetes is an orchestration tool used for managing and scaling containerized applications.",
            correct_answer: "True",
            explanation:
                "Kubernetes automates the deployment, scaling, and management of containerized applications.",
        },
        {
            id: 12,
            type: "Short Answer",
            difficulty: "Medium",
            question:
                "Explain the core benefit of containerization for microservices deployments.",
            sample_answer:
                "Containerization ensures consistency across different environments (development, testing, production) by packaging the application and its dependencies together, leading to 'run anywhere' capabilities and isolation.",
        },
        {
            id: 13,
            type: "Multiple Choice",
            difficulty: "Medium",
            question:
                "Which tool is commonly used for monitoring and alerting in a microservices environment, often paired with Grafana for visualization?",
            options: ["Kafka", "OAuth2", "Prometheus", "RabbitMQ"],
            correct_answer: "Prometheus",
            explanation:
                "Prometheus is an open-source monitoring system with a time-series database, widely used for collecting metrics from microservices.",
        },
        {
            id: 14,
            type: "True/False",
            difficulty: "Medium",
            question: "OAuth2 is primarily an authentication framework.",
            correct_answer: "False",
            explanation:
                "OAuth2 is an authorization framework that allows third-party applications to obtain limited access to an HTTP service, either on behalf of a resource owner or by orchestrating an approval interaction between the resource owner and the HTTP service.",
        },
        {
            id: 15,
            type: "Short Answer",
            difficulty: "Hard",
            question:
                "Name two popular message brokers leveraged for event-driven messaging in microservices.",
            sample_answer: "Apache Kafka, RabbitMQ.",
        },
        {
            id: 16,
            type: "Multiple Choice",
            difficulty: "Medium",
            question:
                "What is one disadvantage of a monolithic application compared to microservices?",
            options: [
                "Easier to deploy",
                "Simpler to scale specific components independently",
                "High coupling, making changes risky",
                "Faster initial development for large teams",
            ],
            correct_answer: "High coupling, making changes risky",
            explanation:
                "In monolithic applications, components are tightly coupled, meaning a change in one part can have unintended side effects across the entire system, making modifications risky.",
        },
        {
            id: 17,
            type: "True/False",
            difficulty: "Medium",
            question:
                "Decentralized data management is a characteristic feature of microservices.",
            correct_answer: "True",
            explanation:
                "Each microservice often owns its data store, promoting loose coupling and independent evolution of services.",
        },
        {
            id: 18,
            type: "Short Answer",
            difficulty: "Hard",
            question:
                "How does the 'Inverse Conway Maneuver' relate to microservices architecture?",
            sample_answer:
                "The Inverse Conway Maneuver suggests structuring organizational teams around business capabilities, encouraging a microservices architecture that reflects this modularity rather than being dictated by existing communication structures.",
        },
        {
            id: 19,
            type: "Multiple Choice",
            difficulty: "Medium",
            question:
                "When implementing an Event-Driven Architecture, which component is responsible for processing events and potentially emitting new ones?",
            options: [
                "Event Store",
                "Event Bus/Broker",
                "Event Producer",
                "Event Consumer/Service",
            ],
            correct_answer: "Event Consumer/Service",
            explanation:
                "Event Consumers (or services) subscribe to events from an event broker, process them, and may generate new events in response.",
        },
        {
            id: 20,
            type: "True/False",
            difficulty: "Easy",
            question:
                "The API Gateway pattern can help with cross-cutting concerns like authentication and rate limiting.",
            correct_answer: "True",
            explanation:
                "An API Gateway can offload common functionalities such as authentication, logging, rate limiting, and caching from individual microservices.",
        },
        {
            id: 21,
            type: "Short Answer",
            difficulty: "Hard",
            question:
                "Describe the main challenge with distributed transactions in a microservices environment.",
            sample_answer:
                "Maintaining atomicity (all or nothing) across multiple services, each with its own database, is complex. Traditional ACID transactions are difficult to achieve; alternatives like Saga pattern or eventual consistency are often used.",
        },
        {
            id: 22,
            type: "Multiple Choice",
            difficulty: "Medium",
            question:
                "Which Spring Cloud component is often used for Service Discovery?",
            options: [
                "Spring Cloud Config",
                "Spring Cloud Eureka",
                "Spring Cloud Stream",
                "Spring Cloud OpenFeign",
            ],
            correct_answer: "Spring Cloud Eureka",
            explanation:
                "Spring Cloud Eureka is a Netflix Eureka-based service registry that allows services to register themselves and discover others.",
        },
        {
            id: 23,
            type: "True/False",
            difficulty: "Medium",
            question:
                "In a microservices architecture, it's recommended to use a single, shared database for all services to simplify data persistence.",
            correct_answer: "False",
            explanation:
                "Decentralized data management, where each service owns its data store, is a common practice to promote independence and loose coupling. A single shared database would introduce tight coupling.",
        },
        {
            id: 24,
            type: "Short Answer",
            difficulty: "Easy",
            question:
                "What is the primary communication mechanism used in RESTful APIs?",
            sample_answer: "HTTP (Hypertext Transfer Protocol).",
        },
        {
            id: 25,
            type: "Multiple Choice",
            difficulty: "Medium",
            question: "What is a 'pod' in Kubernetes?",
            options: [
                "A single Docker container",
                "A collection of virtual machines",
                "The smallest deployable unit that can be created and managed in Kubernetes, often containing one or more containers",
                "A network load balancer",
            ],
            correct_answer:
                "The smallest deployable unit that can be created and managed in Kubernetes, often containing one or more containers",
            explanation:
                "A Pod represents a single instance of a running process in your cluster. Pods can contain one or more containers, but they are typically used for a single main container.",
        },
        {
            id: 26,
            type: "True/False",
            difficulty: "Easy",
            question:
                "Docker images are lightweight, standalone, executable packages of software.",
            correct_answer: "True",
            explanation:
                "Docker images are immutable templates that define an application and all its dependencies, making them highly portable and consistent.",
        },
        {
            id: 27,
            type: "Short Answer",
            difficulty: "Medium",
            question:
                "How does Kubernetes facilitate the scaling of microservices?",
            sample_answer:
                "Kubernetes allows for horizontal scaling by automatically creating or removing replica Pods based on resource utilization (CPU, memory) or custom metrics, and it can distribute traffic across these replicas.",
        },
        {
            id: 28,
            type: "Multiple Choice",
            difficulty: "Medium",
            question:
                "Which of the following is a tool used for visualizing metrics collected by Prometheus?",
            options: ["Kafka", "Grafana", "OpenID Connect", "Docker Swarm"],
            correct_answer: "Grafana",
            explanation:
                "Grafana is a popular open-source platform for monitoring and observability, often used to create dashboards from Prometheus data sources.",
        },
        {
            id: 29,
            type: "True/False",
            difficulty: "Medium",
            question:
                "Logging in a microservices environment should primarily involve writing logs to local files on each service's host.",
            correct_answer: "False",
            explanation:
                "For effective observability in microservices, centralized logging solutions (e.g., ELK Stack, Splunk) are preferred to aggregate logs from all services, making analysis and troubleshooting easier.",
        },
        {
            id: 30,
            type: "Short Answer",
            difficulty: "Hard",
            question:
                "What is the difference between OAuth2 and OpenID Connect?",
            sample_answer:
                "OAuth2 is an authorization framework, allowing delegated access to resources. OpenID Connect (OIDC) is an authentication layer built on top of OAuth2, providing identity verification and basic profile information about the end-user.",
        },
        {
            id: 31,
            type: "Multiple Choice",
            difficulty: "Hard",
            question:
                "Which of these is NOT a typical benefit of microservices architecture?",
            options: [
                "Reduced operational complexity",
                "Improved fault isolation",
                "Faster independent deployments",
                "Technology stack flexibility",
            ],
            correct_answer: "Reduced operational complexity",
            explanation:
                "While microservices offer many benefits, they often introduce increased operational complexity due to the distributed nature, requiring robust monitoring, logging, and deployment pipelines.",
        },
        {
            id: 32,
            type: "True/False",
            difficulty: "Medium",
            question:
                "A key principle of microservices is to have small, autonomous teams responsible for specific services.",
            correct_answer: "True",
            explanation:
                "Microservices align well with Conway's Law, promoting small, cross-functional teams that own the full lifecycle of a service.",
        },
        {
            id: 33,
            type: "Short Answer",
            difficulty: "Medium",
            question:
                "What is 'observability' in the context of microservices?",
            sample_answer:
                "Observability refers to the ability to understand the internal state of a system based on its external outputs (metrics, logs, traces), crucial for monitoring and troubleshooting distributed microservices.",
        },
        {
            id: 34,
            type: "Multiple Choice",
            difficulty: "Medium",
            question:
                "In an Event-Driven Architecture, what is the role of an 'Event Broker' (e.g., Kafka, RabbitMQ)?",
            options: [
                "To process business logic for events",
                "To store long-term historical event data",
                "To enable loose coupling between event producers and consumers",
                "To act as a central database for all event data",
            ],
            correct_answer:
                "To enable loose coupling between event producers and consumers",
            explanation:
                "Event brokers facilitate asynchronous communication, allowing producers to publish events without knowing about the consumers, and consumers to subscribe without knowing about the producers.",
        },
        {
            id: 35,
            type: "True/False",
            difficulty: "Hard",
            question:
                "Saga pattern is a design pattern used to manage distributed transactions in microservices by ensuring eventual consistency.",
            correct_answer: "True",
            explanation:
                "The Saga pattern is a way to maintain data consistency in a distributed system without using two-phase commit protocols. It achieves this by a sequence of local transactions, each updating data and publishing an event to trigger the next transaction.",
        },
        {
            id: 36,
            type: "Short Answer",
            difficulty: "Hard",
            question:
                "How does the 'Bulkhead' pattern contribute to fault tolerance in microservices?",
            sample_answer:
                "The Bulkhead pattern isolates components to prevent failures in one part of the system from bringing down the entire system. For example, by limiting the number of concurrent calls to a service or using separate connection pools for different services.",
        },
        {
            id: 37,
            type: "Multiple Choice",
            difficulty: "Medium",
            question:
                "Which component of Spring Cloud is typically used for client-side load balancing and communication with other services using a declarative REST client?",
            options: [
                "Spring Cloud Sleuth",
                "Spring Cloud Gateway",
                "Spring Cloud Feign (now OpenFeign)",
                "Spring Cloud Bus",
            ],
            correct_answer: "Spring Cloud Feign (now OpenFeign)",
            explanation:
                "Spring Cloud OpenFeign makes writing web service clients easier by providing a declarative HTTP client that integrates with Ribbon for client-side load balancing.",
        },
        {
            id: 38,
            type: "True/False",
            difficulty: "Easy",
            question:
                "HTTP is the only protocol that can be used for inter-service communication in microservices.",
            correct_answer: "False",
            explanation:
                "While HTTP/REST is common, other protocols like gRPC, message queues (Kafka, RabbitMQ), or even custom TCP protocols can be used for inter-service communication.",
        },
        {
            id: 39,
            type: "Short Answer",
            difficulty: "Medium",
            question:
                "What is the concept of 'bounded contexts' in microservices design?",
            sample_answer:
                "Bounded contexts define the boundaries within which a particular model (data, logic) is consistently defined and applicable, helping to delineate microservice responsibilities and prevent domain model overlaps.",
        },
        {
            id: 40,
            type: "Multiple Choice",
            difficulty: "Hard",
            question:
                "When deploying microservices to Kubernetes, what is a 'Deployment' object primarily used for?",
            options: [
                "Exposing services to external traffic",
                "Managing persistent storage volumes",
                "Declaratively managing replica sets for Pods, ensuring desired state",
                "Running one-off tasks and batch jobs",
            ],
            correct_answer:
                "Declaratively managing replica sets for Pods, ensuring desired state",
            explanation:
                "A Kubernetes Deployment provides declarative updates for Pods and ReplicaSets. You describe a desired state in a Deployment, and the Deployment Controller changes the actual state to the desired state at a controlled rate.",
        },
        {
            id: 41,
            type: "True/False",
            difficulty: "Medium",
            question:
                "Using Docker containers ensures that a microservice will run exactly the same way in development, staging, and production environments.",
            correct_answer: "True",
            explanation:
                "This is a core benefit of containerization, as it packages the application and its dependencies into a consistent, isolated environment.",
        },
        {
            id: 42,
            type: "Short Answer",
            difficulty: "Hard",
            question:
                "How can 'health checks' be used effectively in a microservices architecture managed by Kubernetes?",
            sample_answer:
                "Kubernetes can use liveness and readiness probes defined in health checks to determine if a container is running, and if it's ready to serve traffic. This allows Kubernetes to restart unhealthy containers or take them out of service until they are ready, improving overall system resilience.",
        },
        {
            id: 43,
            type: "Multiple Choice",
            difficulty: "Medium",
            question:
                "Which security protocol is used for federated identity management, allowing users to log in once and access multiple applications?",
            options: ["HTTPS", "OpenID Connect", "SSH", "Kerberos"],
            correct_answer: "OpenID Connect",
            explanation:
                "OpenID Connect is an authentication layer on top of OAuth 2.0, enabling clients to verify the identity of the end-user based on authentication performed by an authorization server.",
        },
        {
            id: 44,
            type: "True/False",
            difficulty: "Hard",
            question:
                "Distributed tracing is essential in microservices for understanding the flow of requests across multiple services and identifying latency bottlenecks.",
            correct_answer: "True",
            explanation:
                "With requests traversing multiple services, distributed tracing provides end-to-end visibility, showing the path a request takes and the time spent in each service, which is critical for debugging and performance optimization.",
        },
        {
            id: 45,
            type: "Short Answer",
            difficulty: "Easy",
            question:
                "What is the primary purpose of logging in a microservices architecture?",
            sample_answer:
                "To collect information about the behavior and state of services for monitoring, debugging, auditing, and troubleshooting.",
        },
        {
            id: 46,
            type: "Multiple Choice",
            difficulty: "Hard",
            question:
                "Which of the following data persistence strategies is generally preferred for microservices?",
            options: [
                "A single, large relational database shared by all services.",
                "Each microservice owning its dedicated database (polyglot persistence encouraged).",
                "Using a global NoSQL database for all data.",
                "Storing all data in in-memory caches.",
            ],
            correct_answer:
                "Each microservice owning its dedicated database (polyglot persistence encouraged).",
            explanation:
                "This approach promotes loose coupling and allows services to choose the best database technology for their specific needs (polyglot persistence), aligning with the principle of independent deployability.",
        },
        {
            id: 47,
            type: "True/False",
            difficulty: "Easy",
            question:
                "Spring Cloud provides tools and patterns for building common distributed systems patterns, such as configuration management and service discovery.",
            correct_answer: "True",
            explanation:
                "Spring Cloud builds on Spring Boot to provide abstractions and components for common patterns in distributed systems, making it easier to build robust microservices.",
        },
        {
            id: 48,
            type: "Short Answer",
            difficulty: "Medium",
            question:
                "What is the role of a 'Service Mesh' (e.g., Istio, Linkerd) in a microservices deployment?",
            sample_answer:
                "A Service Mesh provides a dedicated infrastructure layer for handling service-to-service communication. It externalizes concerns like traffic management, security, observability, and resiliency from individual services, often using sidecar proxies.",
        },
        {
            id: 49,
            type: "Multiple Choice",
            difficulty: "Medium",
            question:
                "When designing RESTful APIs for microservices, which HTTP method is typically used for creating a new resource?",
            options: ["GET", "PUT", "POST", "DELETE"],
            correct_answer: "POST",
            explanation:
                "POST is typically used to create a new resource on the server. GET retrieves a resource, PUT updates a resource (idempotently), and DELETE removes a resource.",
        },
        {
            id: 50,
            type: "True/False",
            difficulty: "Hard",
            question:
                "Microservices are inherently more secure than monolithic applications due to their smaller codebase.",
            correct_answer: "False",
            explanation:
                "While smaller codebases can reduce the attack surface for a *single* service, the distributed nature of microservices introduces new security challenges related to inter-service communication, API gateways, decentralized identity, and increased network attack surface, requiring explicit security measures.",
        },
    ],
};

export const sampleExam: Exam = {
    id: null,
    examTitle: "Microservice Learning Plan Mock Exam",
    totalQuestions: 50,
    difficulty: "Mixed",
    estimatedCompletionMinutes: 75,
    questionTypes: ["True/False", "Multiple Choice", "Short Answer"],
    questions: sampleExamApiResponse.questions.map((q) => ({
        id: q.id,
        type: q.type,
        difficulty: q.difficulty,
        question: q.question,
        options: q.options || [],
        correctAnswer: q.correct_answer || "",
        explanation: q.explanation || "",
        sampleAnswer: q.sample_answer || "",
        guidelines: q.guidelines || "",
    })),
};
