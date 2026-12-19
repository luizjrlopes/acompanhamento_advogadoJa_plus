const mongoose = require('mongoose');
const { User } = require('../model/usuarios');
const { Operation } = require('../model/comercial');
const { need } = require('../utils/http');

const types = ['oab', 'academic'];
const view = (operation, user) => ({
  id: operation.id,
  type: operation.type,
  status: operation.status,
  submittedAt: operation.createdAt,
  updatedAt: operation.updatedAt,
  user: user ? { id: user.id, name: user.name, email: user.email } : null,
  data: operation.data,
});

exports.list = async (_req, res) => {
  const rows = await Operation.find({ type: { $in: types }, status: 'pendente' })
    .sort({ createdAt: 1 }).limit(100);
  const users = await User.find({ _id: { $in: rows.map(row => row.user) } }).select('name email');
  const byId = new Map(users.map(user => [user.id, user]));
  res.json(rows.map(row => view(row, byId.get(String(row.user)))));
};

exports.detail = async (req, res) => {
  need(mongoose.isValidObjectId(req.params.id), 'Operação inválida');
  const operation = await Operation.findOne({ _id: req.params.id, type: { $in: types } });
  need(operation, 'Operação inexistente', 404);
  res.json(view(operation, await User.findById(operation.user).select('name email')));
};

exports.decide = async (req, res) => {
  need(mongoose.isValidObjectId(req.params.id), 'Operação inválida');
  const { decision, actor, reason } = req.body || {};
  need(['approve', 'reject'].includes(decision), 'Decisão inválida');
  need(typeof actor === 'string' && actor.trim().length >= 2 && actor.length <= 80, 'Identifique o operador');
  need(decision !== 'reject' || (typeof reason === 'string' && reason.trim().length >= 3 && reason.length <= 500), 'Informe o motivo da rejeição');
  need(reason === undefined || (typeof reason === 'string' && reason.length <= 500), 'Motivo inválido');
  let decided;
  const session = await mongoose.startSession();
  try {
    await session.withTransaction(async () => {
      const operation = await Operation.findOne({ _id: req.params.id, type: { $in: types }, status: 'pendente' }).session(session);
      need(operation, 'Pendência inexistente ou já decidida', 409);
      const user = await User.findById(operation.user).session(session);
      need(user, 'Conta inexistente', 409);
      need(user.roles.includes(operation.type === 'oab' ? 'Advogado' : 'Estudante'), 'Perfil incompatível', 409);
      const status = decision === 'approve' ? 'aprovado' : 'reprovado';
      const at = new Date();
      const updated = await Operation.findOneAndUpdate(
        { _id: operation.id, status: 'pendente' },
        { $set: { status, 'data.adminDecision': { actor: actor.trim(), at, from: 'pendente', to: status, reason: reason?.trim() || '' } } },
        { new: true, session },
      );
      need(updated, 'Pendência já decidida', 409);
      if (decision === 'approve') {
        const patch = operation.type === 'oab'
          ? { oab: operation.data.number, oabUf: operation.data.uf, areas: operation.data.areas, oabValidated: true, oabVerifiedName: user.name }
          : { academic: operation.data, academicValidated: true };
        await User.updateOne({ _id: user.id }, { $set: patch }, { session });
      }
      decided = { id: updated.id, type: updated.type, status, actor: actor.trim(), at };
    });
  } finally { await session.endSession(); }
  if (decided.type === 'oab' && decided.status === 'aprovado') {
    try { await require('./comercial/officeInvites').autoJoin(await User.findById((await Operation.findById(decided.id)).user)); }
    catch { decided.officeLinkPending = true; }
  }
  res.json(decided);
};
