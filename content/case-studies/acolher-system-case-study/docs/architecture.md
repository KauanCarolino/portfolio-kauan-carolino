# Arquitetura — Sistema Acolher (Case Study)

## Componentes

```mermaid
flowchart LR
  subgraph sync [Sincrono]
    Web[Django_Views_API]
    DB[(PostgreSQL)]
  end
  subgraph async [Assincrono]
    Broker[Redis_Broker]
    Worker[Celery]
    Cache[Redis_Cache]
  end
  Web --> DB
  Web --> Cache
  Web --> Broker
  Worker --> Broker
  Worker --> DB
```

## Padrões

| Padrão | Uso |
|--------|-----|
| Cache-aside | Leituras quentes do dashboard |
| Filas | E-mail, notificações, exports |
| Fat services | Regras de negócio fora das views |

## Segurança de dados

- Não cachear PII.
- Logs com IDs, não e-mails/nomes em claro.
- Tasks recebem IDs e recarregam o necessário do banco.
