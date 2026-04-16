import { Model, DataTypes } from 'sequelize';
import sequelize from "./Database.js";

export default class AvaliacaoPedido extends Model {
    
    static associate(models) {
        Avaliacao.belongsTo(models.Pedido, {
            foreignKey: 'pedido_id',
            as: 'pedido'
        });
    }
}

AvaliacaoPedido.init(
    {
        pedido_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            references: {
                model: 'pedidos',
                key: 'id'
            }
        },
        nota: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1,
                max: 5
            }
        },
        comentario: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    },
    {
        sequelize,
        modelName: 'AvaliacaoPedido',
        tableName: 'avaliacoesPedidos',
        timestamps: true,
        paranoid: true
    }
);