import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';

// Test süresini artır (isteğe bağlı)
configure({ testIdAttribute: 'data-testid' });
