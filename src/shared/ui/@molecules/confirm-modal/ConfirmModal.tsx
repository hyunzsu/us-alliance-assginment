import { css, SerializedStyles } from '@emotion/react';
import { Modal } from '../modal';
import { Button } from '../../@atoms';
import { colors } from '../../theme';

export interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isDestructive?: boolean;
  overrideCss?: SerializedStyles;
}

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = '확인',
  cancelText = '취소',
  isDestructive = false,
  overrideCss,
}: ConfirmModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} overrideCss={overrideCss}>
      <div css={contentStyles}>
        <p css={messageStyles}>{message}</p>
        <div css={buttonGroupStyles}>
          <Button variant="outline" onClick={onClose}>
            {cancelText}
          </Button>
          <Button
            variant="solid"
            onClick={onConfirm}
            overrideCss={isDestructive ? destructiveButtonStyles : undefined}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

const contentStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
});

const messageStyles = css({
  fontSize: '14px',
  color: colors.blueGrey300,
  lineHeight: 1.6,
  textAlign: 'center',
});

const buttonGroupStyles = css({
  display: 'flex',
  justifyContent: 'center',
  gap: '12px',
});

const destructiveButtonStyles = css({
  backgroundColor: colors.red100,
  '&:hover': {
    backgroundColor: '#D42F30',
  },
  '&:active': {
    backgroundColor: '#B82828',
  },
});
