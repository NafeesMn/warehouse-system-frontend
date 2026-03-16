import type { PropsWithChildren, ReactNode } from 'react'

interface FormCardProps {
  title: string
  description?: string
  actions?: ReactNode
}

export function FormCard({ title, description, actions, children }: PropsWithChildren<FormCardProps>) {
  return (
    <section className="panel-card form-card">
      <div className="section-heading">
        <div>
          <h3>{title}</h3>
          {description ? <p>{description}</p> : null}
        </div>
        {actions ? <div>{actions}</div> : null}
      </div>
      {children}
    </section>
  )
}