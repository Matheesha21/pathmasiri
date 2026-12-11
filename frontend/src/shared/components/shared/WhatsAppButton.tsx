import React from 'react'
import { MessageCircle } from 'lucide-react'

import { ButtonLink } from '../ui/Button'
import { whatsappLink } from '../../features/inquiries/services/inquiryService'

interface Props {
  message: string
  number?: string
  variant?: 'primary' | 'dark' | 'cyan'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children?: React.ReactNode
}

/** Opens WhatsApp with a prefilled message. */
export function WhatsAppButton({ message, number, variant = 'primary', size = 'lg', className, children = 'Chat on WhatsApp' }: Props) {
  return (
    <ButtonLink href={whatsappLink(message, number)} external variant={variant} size={size} className={className}>
      <MessageCircle className="h-5 w-5" /> {children}
    </ButtonLink>
  )
}
