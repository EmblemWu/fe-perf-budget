export const budgetConfig = {
  bundle: {
    stage: 'week8',
    thresholds: {
      totalBytes: 310 * 1024,
      entryBytes: 300 * 1024,
      totalGzipBytes: 105 * 1024,
      totalBrotliBytes: 90 * 1024,
    },
  },
  vitals: {
    stage: 'week8',
    attempts: 2,
    thresholds: {
      LCP: 2500,
      CLS: 0.1,
      INP: 200,
    },
    jitterBuffer: {
      LCP: 200,
      CLS: 0.02,
      INP: 25,
    },
  },
}

export function withForceFail(result, forceFailEnvVar, reason) {
  if (process.env[forceFailEnvVar] === '1') {
    return {
      ...result,
      pass: false,
      failed: [...new Set([...(result.failed ?? []), reason])],
      forceFail: true,
    }
  }
  return result
}
