import { useState, useCallback } from 'react';

interface UseModalProps {
  openOnMount?: boolean;
}

export const useModal = ({ openOnMount = false }: UseModalProps = {}) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(openOnMount);

  const handleModalOpen = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleModalClose = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return {
    isModalOpen,
    handleModalOpen,
    handleModalClose,
  };
};
