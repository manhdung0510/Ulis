import '@testing-library/jest-dom/vitest';
import { configure } from '@testing-library/react';

// Allow enough time for React.lazy route chunks under parallel Vitest execution.
configure({ asyncUtilTimeout: 4000 });
