import { ReactNode } from 'react';
import { FormProvider, UseFormReturn } from 'react-hook-form';
import { css } from '@emotion/react';
import { SubHeader } from '@/shared/ui';
import { type ContentFormData } from '@/entities/content';

interface ContentFormBaseProps {
  title: string;
  methods: UseFormReturn<ContentFormData>;
  actions: ReactNode;
  children: ReactNode;
}

export function ContentFormBase({
  title,
  methods,
  actions,
  children,
}: ContentFormBaseProps) {
  return (
    <FormProvider {...methods}>
      <div css={containerStyles}>
        <SubHeader title={title} actions={actions} />
        <form css={formStyles}>{children}</form>
      </div>
    </FormProvider>
  );
}

const containerStyles = css({
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 24px',
  marginBottom: '300px',
  width: '100%',
});

const formStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  padding: '32px 0',
});
