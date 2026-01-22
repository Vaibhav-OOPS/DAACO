export function workRequestToText(wr) {
  return `
Work Request ${wr.id}.
Subject: ${wr.subject}.
Asset: ${wr.assetName}.
Category: ${wr.category}.
Priority: ${wr.priority}.
Status: ${wr.status}.
Facility: ${wr.facility}.
Location: ${wr.loc}.
`;
}

export function workOrderToText(wo) {
  return `
Work Order ${wo.id}.
Subject: ${wo.subject}.
Category: ${wo.category}.
Priority: ${wo.priority}.
Status: ${wo.status}.
Assets: ${wo.asset?.join(", ")}.
Location: ${wo.loc}.
`;
}
