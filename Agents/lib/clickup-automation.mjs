import axios from 'axios';

/** ClickUp custom field: set dropdown by option order index (0 = first option, …). */
export async function setAutomationOrderIndex(token, taskId, fieldId, orderIndex) {
  await axios.post(
    `https://api.clickup.com/api/v2/task/${taskId}/field/${fieldId}`,
    { value: orderIndex },
    {
      headers: {
        Authorization: token,
        'Content-Type': 'application/json',
      },
    }
  );
}

/** Resolve Automation custom field UUID from full task object or env */
export function resolveAutomationFieldId(task, envFieldId) {
  if (envFieldId && String(envFieldId).trim()) {
    return String(envFieldId).trim();
  }
  const f = task?.custom_fields?.find((cf) => cf.name === 'Automation');
  return f?.id ?? null;
}

/** User-facing Automation option order indices (see ClickUp field config). */
export const AutomationIndex = {
  NeedTestPlan: 0,
  TestPlanReady: 1,
  Reviewed: 2,
  TestsGenerated: 3,
};
