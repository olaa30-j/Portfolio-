import 'server-only';
import { db } from './db';

export async function listProjects(){
    return db.orm.public.Project.orderBy((p) => p.createdAt.desc()).all()
}

export async function getProject(id: string){
    return db.orm.public.Project.where({id}).first()
}