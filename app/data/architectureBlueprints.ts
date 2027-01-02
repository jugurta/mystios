export interface ArchitectureLayer {
  id: string
  nameKey: string
  roleKey: string
  summaryKey: string
  responsibilitiesKeys: string[]
  tradeoffKey: string
  tech: string[]
  codeLang: string
  codeSnippet: string
  icon: string
  connections: string[]
}

export interface ArchitectureBlueprint {
  id: string
  titleKey: string
  subtitleKey: string
  badge: string
  icon: string
  layers: ArchitectureLayer[]
}

export const architectureBlueprintsData: ArchitectureBlueprint[] = [
  {
    id: 'hexagonal',
    titleKey: 'arch.hexagonal.title',
    subtitleKey: 'arch.hexagonal.subtitle',
    badge: 'Java 21 · Spring Boot 3',
    icon: 'i-lucide-layers',
    layers: [
      {
        id: 'inbound',
        nameKey: 'arch.hexagonal.layers.inbound.name',
        roleKey: 'arch.hexagonal.layers.inbound.role',
        summaryKey: 'arch.hexagonal.layers.inbound.summary',
        responsibilitiesKeys: [
          'arch.hexagonal.layers.inbound.r1',
          'arch.hexagonal.layers.inbound.r2',
          'arch.hexagonal.layers.inbound.r3'
        ],
        tradeoffKey: 'arch.hexagonal.layers.inbound.tradeoff',
        tech: ['OpenAPI 3', 'Spring MVC / WebFlux', 'Kafka Consumer', 'MapStruct'],
        icon: 'i-lucide-arrow-right',
        connections: ['application'],
        codeLang: 'java',
        codeSnippet: `@RestController
@RequiredArgsConstructor
public class OrderController implements OrdersApi {

    private final CreateOrderUseCase createOrder;

    @Override
    public ResponseEntity<OrderResponse> createOrder(CreateOrderRequest req) {
        var command = new CreateOrderCommand(req.customerId(), req.items());
        var order = createOrder.execute(command);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(OrderResponse.from(order));
    }
}`
      },
      {
        id: 'application',
        nameKey: 'arch.hexagonal.layers.application.name',
        roleKey: 'arch.hexagonal.layers.application.role',
        summaryKey: 'arch.hexagonal.layers.application.summary',
        responsibilitiesKeys: [
          'arch.hexagonal.layers.application.r1',
          'arch.hexagonal.layers.application.r2',
          'arch.hexagonal.layers.application.r3'
        ],
        tradeoffKey: 'arch.hexagonal.layers.application.tradeoff',
        tech: ['Use Cases', 'Inbound / Outbound Ports', 'ArchUnit', 'JUnit 5'],
        icon: 'i-lucide-cpu',
        connections: ['inbound', 'domain', 'outbound'],
        codeLang: 'java',
        codeSnippet: `public final class CreateOrderService implements CreateOrderUseCase {

    private final OrderRepositoryPort orderRepository;
    private final OrderEventPublisherPort eventPublisher;

    @Override
    public Order execute(CreateOrderCommand cmd) {
        Order order = Order.create(cmd.customerId(), cmd.items());
        Order saved = orderRepository.save(order);
        eventPublisher.publish(new OrderCreatedEvent(saved.id()));
        return saved;
    }
}`
      },
      {
        id: 'domain',
        nameKey: 'arch.hexagonal.layers.domain.name',
        roleKey: 'arch.hexagonal.layers.domain.role',
        summaryKey: 'arch.hexagonal.layers.domain.summary',
        responsibilitiesKeys: [
          'arch.hexagonal.layers.domain.r1',
          'arch.hexagonal.layers.domain.r2',
          'arch.hexagonal.layers.domain.r3'
        ],
        tradeoffKey: 'arch.hexagonal.layers.domain.tradeoff',
        tech: ['Pure Java 21 Records', 'Aggregates', 'Value Objects', 'Zero Framework'],
        icon: 'i-lucide-shield-check',
        connections: ['application'],
        codeLang: 'java',
        codeSnippet: `public record Order(OrderId id, CustomerId customerId, List<OrderLine> lines, OrderStatus status) {

    public Order {
        if (lines == null || lines.isEmpty()) {
            throw new IllegalDomainStateException("Order must contain at least one line");
        }
        lines = List.copyOf(lines);
    }

    public static Order create(CustomerId customerId, List<OrderLine> lines) {
        return new Order(OrderId.newId(), customerId, lines, OrderStatus.PENDING);
    }
}`
      },
      {
        id: 'outbound',
        nameKey: 'arch.hexagonal.layers.outbound.name',
        roleKey: 'arch.hexagonal.layers.outbound.role',
        summaryKey: 'arch.hexagonal.layers.outbound.summary',
        responsibilitiesKeys: [
          'arch.hexagonal.layers.outbound.r1',
          'arch.hexagonal.layers.outbound.r2',
          'arch.hexagonal.layers.outbound.r3'
        ],
        tradeoffKey: 'arch.hexagonal.layers.outbound.tradeoff',
        tech: ['PostgreSQL', 'R2DBC / JPA', 'Redis', 'Testcontainers'],
        icon: 'i-lucide-database',
        connections: ['application'],
        codeLang: 'java',
        codeSnippet: `@ArchTest
static final ArchRule domainMustStayPure = classes()
    .that().resideInAPackage("..domain..")
    .should().onlyDependOnClassesThat()
    .resideInAnyPackage("..domain..", "java..");

@Repository
@RequiredArgsConstructor
public class PostgresOrderAdapter implements OrderRepositoryPort {
    private final SpringDataOrderRepo jpaRepo;
    @Override public Order save(Order order) {
        return jpaRepo.save(OrderEntity.from(order)).toDomain();
    }
}`
      }
    ]
  },
  {
    id: 'ai-agentic',
    titleKey: 'arch.ai.title',
    subtitleKey: 'arch.ai.subtitle',
    badge: 'AI · RAG & Agents',
    icon: 'i-lucide-sparkles',
    layers: [
      {
        id: 'gateway',
        nameKey: 'arch.ai.layers.gateway.name',
        roleKey: 'arch.ai.layers.gateway.role',
        summaryKey: 'arch.ai.layers.gateway.summary',
        responsibilitiesKeys: [
          'arch.ai.layers.gateway.r1',
          'arch.ai.layers.gateway.r2',
          'arch.ai.layers.gateway.r3'
        ],
        tradeoffKey: 'arch.ai.layers.gateway.tradeoff',
        tech: ['Structured Outputs', 'PII Redaction', 'Rate Limits', 'SSE Streaming'],
        icon: 'i-lucide-shield-check',
        connections: ['orchestrator'],
        codeLang: 'typescript',
        codeSnippet: `export async function handleCopilotRequest(input: UserQuery, tenantId: string) {
  const sanitized = redactPII(input.prompt)
  const decision = await policyGuard.verify(sanitized, tenantId)
  if (!decision.allowed) throw new PolicyViolationError(decision.reason)

  return orchestrator.streamAnswer({ query: sanitized, tenantId })
}`
      },
      {
        id: 'orchestrator',
        nameKey: 'arch.ai.layers.orchestrator.name',
        roleKey: 'arch.ai.layers.orchestrator.role',
        summaryKey: 'arch.ai.layers.orchestrator.summary',
        responsibilitiesKeys: [
          'arch.ai.layers.orchestrator.r1',
          'arch.ai.layers.orchestrator.r2',
          'arch.ai.layers.orchestrator.r3'
        ],
        tradeoffKey: 'arch.ai.layers.orchestrator.tradeoff',
        tech: ['Tool Calling / MCP', 'Multi-Model Routing', 'Retries', 'Typed Schemas'],
        icon: 'i-lucide-bot',
        connections: ['gateway', 'retrieval', 'evals'],
        codeLang: 'typescript',
        codeSnippet: `const result = await llm.generate({
  model: complexity === 'high' ? 'pro-reasoning' : 'fast-flash',
  system: buildSystemPrompt(tenantContext),
  tools: [searchOrdersTool, createTicketTool],
  responseSchema: CopilotActionSchema,
  maxSteps: 4
})`
      },
      {
        id: 'retrieval',
        nameKey: 'arch.ai.layers.retrieval.name',
        roleKey: 'arch.ai.layers.retrieval.role',
        summaryKey: 'arch.ai.layers.retrieval.summary',
        responsibilitiesKeys: [
          'arch.ai.layers.retrieval.r1',
          'arch.ai.layers.retrieval.r2',
          'arch.ai.layers.retrieval.r3'
        ],
        tradeoffKey: 'arch.ai.layers.retrieval.tradeoff',
        tech: ['pgvector / Qdrant', 'Hybrid BM25 + Dense', 'Reranking', 'ACL Filtering'],
        icon: 'i-lucide-database',
        connections: ['orchestrator'],
        codeLang: 'sql',
        codeSnippet: `SELECT id, content, source_url,
       1 - (embedding <=> $1::vector) AS score
FROM knowledge_chunks
WHERE tenant_id = $2
  AND access_scope = ANY($3)
ORDER BY embedding <=> $1::vector
LIMIT 8;`
      },
      {
        id: 'evals',
        nameKey: 'arch.ai.layers.evals.name',
        roleKey: 'arch.ai.layers.evals.role',
        summaryKey: 'arch.ai.layers.evals.summary',
        responsibilitiesKeys: [
          'arch.ai.layers.evals.r1',
          'arch.ai.layers.evals.r2',
          'arch.ai.layers.evals.r3'
        ],
        tradeoffKey: 'arch.ai.layers.evals.tradeoff',
        tech: ['Golden Datasets', 'Groundedness Checks', 'Cost Telemetry', 'CI Gates'],
        icon: 'i-lucide-activity',
        connections: ['orchestrator'],
        codeLang: 'yaml',
        codeSnippet: `ai_eval_gate:
  stage: verify
  script:
    - npm run evals:rag -- --dataset golden-v2.jsonl
    - npm run evals:assert -- --min-faithfulness 0.92 --max-p95-ms 1800`
      }
    ]
  },
  {
    id: 'reactive-kafka',
    titleKey: 'arch.reactive.title',
    subtitleKey: 'arch.reactive.subtitle',
    badge: 'WebFlux · Kafka',
    icon: 'i-lucide-server',
    layers: [
      {
        id: 'edge',
        nameKey: 'arch.reactive.layers.edge.name',
        roleKey: 'arch.reactive.layers.edge.role',
        summaryKey: 'arch.reactive.layers.edge.summary',
        responsibilitiesKeys: [
          'arch.reactive.layers.edge.r1',
          'arch.reactive.layers.edge.r2',
          'arch.reactive.layers.edge.r3'
        ],
        tradeoffKey: 'arch.reactive.layers.edge.tradeoff',
        tech: ['Spring WebFlux', 'Project Reactor', 'Netty', 'Gravitee API Mgmt'],
        icon: 'i-lucide-sparkles',
        connections: ['streaming', 'storage'],
        codeLang: 'java',
        codeSnippet: `@GetMapping(value = "/events/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
public Flux<StockEvent> streamStockUpdates(@RequestParam String storeId) {
    return stockService.watchStore(storeId)
            .onBackpressureLatest()
            .timeout(Duration.ofSeconds(30))
            .retryWhen(Retry.backoff(3, Duration.ofMillis(200)));
}`
      },
      {
        id: 'streaming',
        nameKey: 'arch.reactive.layers.streaming.name',
        roleKey: 'arch.reactive.layers.streaming.role',
        summaryKey: 'arch.reactive.layers.streaming.summary',
        responsibilitiesKeys: [
          'arch.reactive.layers.streaming.r1',
          'arch.reactive.layers.streaming.r2',
          'arch.reactive.layers.streaming.r3'
        ],
        tradeoffKey: 'arch.reactive.layers.streaming.tradeoff',
        tech: ['Apache Kafka', 'Kafka Connect', 'Reactor Kafka', 'DLQ Topics'],
        icon: 'i-lucide-layers',
        connections: ['edge', 'storage', 'observability'],
        codeLang: 'java',
        codeSnippet: `kafkaReceiver.receive()
    .flatMap(record -> processEvent(record.value())
        .thenReturn(record)
        .onErrorResume(ex -> sendToDlq(record, ex).thenReturn(record)), 16)
    .doOnNext(record -> record.receiverOffset().acknowledge())
    .subscribe();`
      },
      {
        id: 'storage',
        nameKey: 'arch.reactive.layers.storage.name',
        roleKey: 'arch.reactive.layers.storage.role',
        summaryKey: 'arch.reactive.layers.storage.summary',
        responsibilitiesKeys: [
          'arch.reactive.layers.storage.r1',
          'arch.reactive.layers.storage.r2',
          'arch.reactive.layers.storage.r3'
        ],
        tradeoffKey: 'arch.reactive.layers.storage.tradeoff',
        tech: ['Redis Reactive', 'R2DBC PostgreSQL', 'Cache-Aside', 'Idempotency'],
        icon: 'i-lucide-database',
        connections: ['edge', 'streaming', 'observability'],
        codeLang: 'java',
        codeSnippet: `public Mono<ProductView> findById(String sku) {
    return redisTemplate.opsForValue().get("product:" + sku)
            .switchIfEmpty(Mono.defer(() -> repository.findBySku(sku)
                .flatMap(view -> redisTemplate.opsForValue()
                    .set("product:" + sku, view, Duration.ofMinutes(15))
                    .thenReturn(view))));
}`
      },
      {
        id: 'observability',
        nameKey: 'arch.reactive.layers.observability.name',
        roleKey: 'arch.reactive.layers.observability.role',
        summaryKey: 'arch.reactive.layers.observability.summary',
        responsibilitiesKeys: [
          'arch.reactive.layers.observability.r1',
          'arch.reactive.layers.observability.r2',
          'arch.reactive.layers.observability.r3'
        ],
        tradeoffKey: 'arch.reactive.layers.observability.tradeoff',
        tech: ['Datadog APM', 'OpenTelemetry', 'Micrometer', 'SLOs & Alerting'],
        icon: 'i-lucide-shield-check',
        connections: ['streaming', 'storage'],
        codeLang: 'yaml',
        codeSnippet: `management:
  endpoints:
    web:
      exposure:
        include: health,info,prometheus
  tracing:
    sampling:
      probability: 1.0
  metrics:
    tags:
      service: stock-reactive-api
      env: production`
      }
    ]
  },
  {
    id: 'gcp-iac',
    titleKey: 'arch.gcp.title',
    subtitleKey: 'arch.gcp.subtitle',
    badge: 'GCP · Terraform',
    icon: 'i-lucide-cloud',
    layers: [
      {
        id: 'cicd',
        nameKey: 'arch.gcp.layers.cicd.name',
        roleKey: 'arch.gcp.layers.cicd.role',
        summaryKey: 'arch.gcp.layers.cicd.summary',
        responsibilitiesKeys: [
          'arch.gcp.layers.cicd.r1',
          'arch.gcp.layers.cicd.r2',
          'arch.gcp.layers.cicd.r3'
        ],
        tradeoffKey: 'arch.gcp.layers.cicd.tradeoff',
        tech: ['GitLab CI/CD', 'GitHub Actions', 'SonarQube', 'Docker Buildx'],
        icon: 'i-lucide-code-2',
        connections: ['terraform', 'gke'],
        codeLang: 'yaml',
        codeSnippet: `stages: [verify, build, plan, deploy]

verify_quality:
  stage: verify
  script:
    - ./mvnw verify sonar:sonar -Dsonar.qualitygate.wait=true

terraform_plan:
  stage: plan
  script:
    - terraform -chdir=infra/prod init
    - terraform -chdir=infra/prod plan -out=tfplan`
      },
      {
        id: 'terraform',
        nameKey: 'arch.gcp.layers.terraform.name',
        roleKey: 'arch.gcp.layers.terraform.role',
        summaryKey: 'arch.gcp.layers.terraform.summary',
        responsibilitiesKeys: [
          'arch.gcp.layers.terraform.r1',
          'arch.gcp.layers.terraform.r2',
          'arch.gcp.layers.terraform.r3'
        ],
        tradeoffKey: 'arch.gcp.layers.terraform.tradeoff',
        tech: ['Terraform', 'Remote GCS State', 'Reusable Modules', 'IAM Least Privilege'],
        icon: 'i-lucide-layers',
        connections: ['cicd', 'gke', 'managed'],
        codeLang: 'hcl',
        codeSnippet: `module "api_service_account" {
  source     = "./modules/iam-sa"
  project_id = var.project_id
  account_id = "mystios-backend-sa"
  roles = [
    "roles/cloudsql.client",
    "roles/secretmanager.secretAccessor",
    "roles/pubsub.publisher"
  ]
}`
      },
      {
        id: 'gke',
        nameKey: 'arch.gcp.layers.gke.name',
        roleKey: 'arch.gcp.layers.gke.role',
        summaryKey: 'arch.gcp.layers.gke.summary',
        responsibilitiesKeys: [
          'arch.gcp.layers.gke.r1',
          'arch.gcp.layers.gke.r2',
          'arch.gcp.layers.gke.r3'
        ],
        tradeoffKey: 'arch.gcp.layers.gke.tradeoff',
        tech: ['Google Kubernetes Engine', 'Docker', 'HPA Autoscaling', 'Readiness Probes'],
        icon: 'i-lucide-server',
        connections: ['cicd', 'terraform', 'managed'],
        codeLang: 'yaml',
        codeSnippet: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: backend-api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: backend-api
  minReplicas: 2
  maxReplicas: 12
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70`
      },
      {
        id: 'managed',
        nameKey: 'arch.gcp.layers.managed.name',
        roleKey: 'arch.gcp.layers.managed.role',
        summaryKey: 'arch.gcp.layers.managed.summary',
        responsibilitiesKeys: [
          'arch.gcp.layers.managed.r1',
          'arch.gcp.layers.managed.r2',
          'arch.gcp.layers.managed.r3'
        ],
        tradeoffKey: 'arch.gcp.layers.managed.tradeoff',
        tech: ['Cloud SQL', 'Pub/Sub', 'Secret Manager', 'Cloud Monitoring'],
        icon: 'i-lucide-cloud',
        connections: ['terraform', 'gke'],
        codeLang: 'hcl',
        codeSnippet: `resource "google_sql_database_instance" "primary" {
  name             = "mystios-pg-prod"
  database_version = "POSTGRES_16"
  region           = var.region
  settings {
    tier              = "db-custom-2-7680"
    availability_type = "REGIONAL"
    backup_configuration {
      enabled                        = true
      point_in_time_recovery_enabled = true
    }
  }
}`
      }
    ]
  }
]
