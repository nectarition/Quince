export const scheduled = async (_: ScheduledEvent, env: Env) => {
  const deployHookUrl = env.DEPLOY_HOOK
  if (!deployHookUrl) {
    console.error('DEPLOY_HOOK environment variable is not set.')
    return
  }

  const response = await fetch(deployHookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  })

  if (!response.ok) {
    console.error(`Failed to trigger deployment. Status: ${response.status}, StatusText: ${response.statusText}`)
  }
  else {
    console.log('Deployment triggered successfully.')
  }
}
