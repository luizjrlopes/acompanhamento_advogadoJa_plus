export class MockError extends Error { status:number; code:string }
export function browserMock(options?: {base?:string}): { handle(method:string,path:string,body?:Record<string,unknown>):Promise<{status:number;data:unknown}> };
